using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.DTOs;
using ProfileBook.API.Models;

namespace ProfileBook.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReportsController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    public ReportsController(ApplicationDbContext db) => _db = db;

    [Authorize]
    [HttpPost]
    public IActionResult Create([FromBody] ReportCreateDto dto)
    {
        var reportingId = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);
        if (!_db.Users.Any(u => u.UserId == dto.ReportedUserId)) return BadRequest("User not found");
        var rep = new Report { ReportingUserId = reportingId, ReportedUserId = dto.ReportedUserId, Reason = dto.Reason };
        _db.Reports.Add(rep); _db.SaveChanges();
        return Ok(rep);
    }

    [Authorize(Roles = "Admin")]
    [HttpGet]
    public IActionResult All() => Ok(_db.Reports
        .Include(r => r.ReportedUser).Include(r => r.ReportingUser)
        .OrderByDescending(r => r.TimeStamp)
        .Select(r => new { r.ReportId, r.Reason, r.TimeStamp, Reported = r.ReportedUser.Username, By = r.ReportingUser.Username }).ToList());
}
