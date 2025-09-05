using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.DTOs;
using ProfileBook.API.Models;
using ProfileBook.API.Services;

namespace ProfileBook.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly JwtService _jwt;
    private readonly IWebHostEnvironment _env;

    public UsersController(ApplicationDbContext db, JwtService jwt, IWebHostEnvironment env)
    {
        _db = db; _jwt = jwt; _env = env;
    }

    [HttpPost("register")]
    public IActionResult Register([FromBody] RegistrationDto dto)
    {
        if (_db.Users.Any(u => u.Username == dto.Username)) return BadRequest("Username exists");
        var user = new User { Username = dto.Username, PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password) };
        _db.Users.Add(user); _db.SaveChanges();
        return Ok(new { user.UserId, user.Username, Message = "Registration successful" });
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginDto dto)
    {
        var u = _db.Users.FirstOrDefault(x => x.Username == dto.Username);
        if (u == null || !BCrypt.Net.BCrypt.Verify(dto.Password, u.PasswordHash)) return Unauthorized("Invalid credentials");
        var token = _jwt.GenerateToken(u);
        return Ok(new { token, user = new { u.UserId, u.Username, u.Role, u.ProfileImage, Message = "Login successful" } });
    }

    [Authorize]
    [HttpGet("search")]
    public IActionResult Search([FromQuery] string q)
    {
        q = (q ?? "").Trim().ToLower();
        var results = _db.Users.Where(u => u.Username.ToLower().Contains(q))
            .Select(u => new { u.UserId, u.Username, u.ProfileImage }).ToList();
        return Ok(results);
    }

    [Authorize]
    [HttpPost("upload-profile")]
    public async Task<IActionResult> UploadProfile(IFormFile file)
    {
        if (file == null || file.Length == 0) return BadRequest("No file");

        var uid = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);
        var uploadsRoot = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads", "profiles");
        Directory.CreateDirectory(uploadsRoot);
        var fileName = $"{uid}_{Guid.NewGuid():N}{Path.GetExtension(file.FileName)}";
        var path = Path.Combine(uploadsRoot, fileName);
        using var fs = System.IO.File.Create(path);
        await file.CopyToAsync(fs);

        var user = _db.Users.Find(uid)!;
        user.ProfileImage = $"/uploads/profiles/{fileName}";
        _db.SaveChanges();
        return Ok(new { user.ProfileImage });
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("all")]
    public IActionResult GetAllUsers()
    {
            var users = _db.Users
                .Select(u => new
                {
                    u.UserId,
                    u.Username,
                    u.Role,
                    u.ProfileImage,
                    PostCount = u.Posts.Count,
                    JoinedDate = u.CreatedAt
                })
                .ToList();

            return Ok(users);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id}/role")]
    public IActionResult UpdateUserRole(int id, [FromBody] string role)
    {
            if (role != "User" && role != "Admin")
            {
                return BadRequest("Role must be 'User' or 'Admin'");
            }

            var user = _db.Users.Find(id);
            if (user == null)
            {
                return NotFound("User not found");
            }

            user.Role = role;
            _db.SaveChanges();

            return Ok(new { message = "User role updated successfully" });
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public IActionResult DeleteUser(int id)
    {
            var currentUserId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            if (id == currentUserId)
            {
                return BadRequest("Cannot delete your own account");
            }

            var user = _db.Users
                .Include(u => u.Posts)
                .Include(u => u.Likes)
                .Include(u => u.Comments)
                .Include(u => u.SentMessages)
                .Include(u => u.ReceivedMessages)
                .Include(u => u.ReportsBy)
                .Include(u => u.ReportsAgainst)
                .Include(u => u.GroupMemberships)
                .FirstOrDefault(u => u.UserId == id);

            if (user == null)
            {
                return NotFound("User not found");
            }

            _db.Likes.RemoveRange(user.Likes);
            _db.Comments.RemoveRange(user.Comments);

            foreach (var post in user.Posts)
            {
                post.UserId = 1; 
            }

            _db.GroupMembers.RemoveRange(user.GroupMemberships);

            _db.Reports.RemoveRange(user.ReportsBy);
            foreach (var report in user.ReportsAgainst)
            {
                report.ReportedUserId = 1; 
            }

            _db.Messages.RemoveRange(user.SentMessages);
            foreach (var message in user.ReceivedMessages)
            {
                message.ReceiverId = 1; 
            }

            _db.Users.Remove(user);
            _db.SaveChanges();

            return Ok(new { message = "User deleted successfully" });
       
    }
}