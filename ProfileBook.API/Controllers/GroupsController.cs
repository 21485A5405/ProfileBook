using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.Models;

namespace ProfileBook.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class GroupsController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    public GroupsController(ApplicationDbContext db) => _db = db;

    [HttpPost]
    public IActionResult Create([FromBody] string groupName)
    {
        var g = new Group { GroupName = groupName };
        _db.Groups.Add(g); _db.SaveChanges();
        return Ok(g);
    }

    [HttpPost("{groupId}/members/{userId}")]
    public IActionResult AddMember(int groupId, int userId)
    {
        if (!_db.Groups.Any(g => g.GroupId == groupId) || !_db.Users.Any(u => u.UserId == userId)) return BadRequest();
        _db.GroupMembers.Add(new GroupMember { GroupId = groupId, UserId = userId });
        _db.SaveChanges();
        return Ok();
    }

    [HttpGet]
    public IActionResult List() => Ok(_db.Groups.Include(g => g.Members).ThenInclude(m => m.User)
        .Select(g => new { g.GroupId, g.GroupName, Members = g.Members.Select(m => m.User.Username) }));
}
