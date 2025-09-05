using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.DTOs;
using ProfileBook.API.Models;
using System.Security.Claims;

namespace ProfileBook.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class LikesController : ControllerBase
    {
        private readonly ApplicationDbContext _db;

        public LikesController(ApplicationDbContext db)
        {
            _db = db;
        }

        [HttpPost]
        public IActionResult LikePost([FromBody] LikeDto likeDto)
        {
        //     try
        //     {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
                
                // Check if already liked
                var existingLike = _db.Likes
                    .FirstOrDefault(l => l.UserId == userId && l.PostId == likeDto.PostId);
                
                if (existingLike != null)
                {
                    return BadRequest("Post already liked");
                }

                var post = _db.Posts.Find(likeDto.PostId);
                if (post == null)
                {
                    return NotFound("Post not found");
                }

                var like = new Like
                {
                    UserId = userId,
                    PostId = likeDto.PostId
                };

                _db.Likes.Add(like);
                _db.SaveChanges();

                return Ok(new { message = "Post liked successfully" });
            // }
            // catch (Exception ex)
            // {
            //     return StatusCode(500, "Error liking post");
            // }
        }

        [HttpDelete("{postId}")]
        public IActionResult UnlikePost(int postId)
        {
            // try
            // {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
                
                var like = _db.Likes
                    .FirstOrDefault(l => l.UserId == userId && l.PostId == postId);
                
                if (like == null)
                {
                    return NotFound("Like not found");
                }

                _db.Likes.Remove(like);
                _db.SaveChanges();

                return Ok(new { message = "Post unliked successfully" });
            // }
            // catch (Exception ex)
            // {
            //     return StatusCode(500, "Error unliking post");
            // }
        }

        [HttpGet("post/{postId}")]
        public IActionResult GetPostLikes(int postId)
        {
            // try
            // {
                var likes = _db.Likes
                    .Include(l => l.User)
                    .Where(l => l.PostId == postId)
                    .Select(l => new
                    {
                        l.LikeId,
                        UserId = l.User.UserId,
                        Username = l.User.Username,
                        l.CreatedAt
                    })
                    .ToList();

                return Ok(likes);
            // }
            // catch (Exception ex)
            // {
            //     return StatusCode(500, "Error retrieving likes");
            // }
        }
    }
}