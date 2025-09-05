using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.DTOs;
using ProfileBook.API.Models;

namespace ProfileBook.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PostsController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly IWebHostEnvironment _env;

    public PostsController(ApplicationDbContext db, IWebHostEnvironment env) { _db = db; _env = env; }

    [HttpGet]
    public IActionResult GetApproved([FromQuery] string? q)
    {
    // try
    // {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value != null 
            ? int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value) 
            : 0;

        var posts = _db.Posts
            .Include(p => p.User)
            .Where(p => p.Status == "Approved" && (q == null || p.Content.Contains(q)))
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new
            {
                p.PostId,
                p.Content,
                p.PostImage,
                p.CreatedAt,
                User = p.User.Username,
                LikeCount = p.Likes.Count,
                CommentCount = p.Comments.Count,
                IsLikedByCurrentUser = userId > 0 && p.Likes.Any(l => l.UserId == userId)
            })
            .ToList();

        return Ok(posts);
    // }
    // catch (Exception ex)
    // {
    //     return StatusCode(500, "Error retrieving posts");
    // }
}

    [Authorize]
    [HttpPost]
    public IActionResult Create([FromBody] PostCreateDto dto)
    {
        var uid = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);
        var post = new Post { Content = dto.Content, UserId = uid, Status = "Pending" };
        _db.Posts.Add(post); _db.SaveChanges();
        return Ok(post);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id}/status")]
    public IActionResult Approve(int id, [FromBody] ApproveDto dto)
    {
        var post = _db.Posts.Find(id);
        if (post == null) return NotFound();
        post.Status = dto.Status;
        _db.SaveChanges();
        return Ok(post);
    }

    [Authorize]
    [HttpPost("{id}/upload-image")]
    public async Task<IActionResult> UploadImage(int id, IFormFile file)
    {
        var post = _db.Posts.Find(id);
        if (post == null) return NotFound();
        if (file == null || file.Length == 0) return BadRequest();
        var uploadsRoot = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads", "posts");
        Directory.CreateDirectory(uploadsRoot);
        var name = $"{id}_{Guid.NewGuid():N}{Path.GetExtension(file.FileName)}";
        var path = Path.Combine(uploadsRoot, name);
        using var fs = System.IO.File.Create(path);
        await file.CopyToAsync(fs);
        post.PostImage = $"/uploads/posts/{name}";
        _db.SaveChanges();
        return Ok(new { post.PostImage });
    }
    
}
