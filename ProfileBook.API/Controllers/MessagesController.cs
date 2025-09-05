using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.DTOs;
using ProfileBook.API.Models;

namespace ProfileBook.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class MessagesController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    public MessagesController(ApplicationDbContext db) { _db = db; }

    [HttpPost]
    public IActionResult Send([FromBody] MessageCreateDto dto)
    {
        var senderId = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);
        if (!_db.Users.Any(u => u.UserId == dto.ReceiverId)) return BadRequest("Receiver not found");
        var m = new Message { SenderId = senderId, ReceiverId = dto.ReceiverId, MessageContent = dto.MessageContent };
        _db.Messages.Add(m); _db.SaveChanges();
        return Ok(m);
    }

    [HttpGet("{otherUserId}")]
    public IActionResult Thread(int otherUserId)
    {
        var me = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);
        var msgs = _db.Messages.Where(x =>
            (x.SenderId == me && x.ReceiverId == otherUserId) ||
            (x.SenderId == otherUserId && x.ReceiverId == me))
            .OrderBy(x => x.TimeStamp).ToList();
        return Ok(msgs);
    }
}

