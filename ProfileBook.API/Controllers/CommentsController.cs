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
    public class CommentsController : ControllerBase
    {
        private readonly ApplicationDbContext _db;

        public CommentsController(ApplicationDbContext db)
        {
            _db = db;
        }

        [HttpPost]
        public IActionResult CreateComment([FromBody] CommentCreateDto commentDto)
        {
            // try
            // {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
                
                var post = _db.Posts.Find(commentDto.PostId);
                if (post == null)
                {
                    return NotFound("Post not found");
                }

                var comment = new Comment
                {
                    UserId = userId,
                    PostId = commentDto.PostId,
                    Content = commentDto.Content
                };

                _db.Comments.Add(comment);
                _db.SaveChanges();

               
                var commentResponse = _db.Comments
                    .Include(c => c.User)
                    .Where(c => c.CommentId == comment.CommentId)
                    .Select(c => new CommentResponseDto
                    {
                        Id = c.CommentId,
                        PostId = c.PostId,
                        UserId = c.User.UserId,
                        Username = c.User.Username,
                        Content = c.Content,
                        CreatedAt = c.CreatedAt
                    })
                    .FirstOrDefault();

                return Ok(commentResponse);
            // }
            // catch (Exception ex)
            // {
            //     return StatusCode(500, "Error creating comment");
            // }
        }

        [HttpGet("post/{postId}")]
        public IActionResult GetPostComments(int postId)
        {
            // try
            // {
                var comments = _db.Comments
                    .Include(c => c.User)
                    .Where(c => c.PostId == postId)
                    .OrderByDescending(c => c.CreatedAt)
                    .Select(c => new CommentResponseDto
                    {
                        Id = c.CommentId,
                        PostId = c.PostId,
                        UserId = c.User.UserId,
                        Username = c.User.Username,
                        Content = c.Content,
                        CreatedAt = c.CreatedAt
                    })
                    .ToList();

                return Ok(comments);
            // }
            // catch (Exception ex)
            // {
            //     return StatusCode(500, "Error retrieving comments");
            // }
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteComment(int id)
        {
            // try
            // {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
                
                var comment = _db.Comments
                    .Include(c => c.User)
                    .FirstOrDefault(c => c.CommentId == id);

                if (comment == null)
                {
                    return NotFound("Comment not found");
                }

                if (comment.User.UserId!= userId && !User.IsInRole("Admin"))
                {
                    return Forbid("You can only delete your own comments");
                }

                _db.Comments.Remove(comment);
                _db.SaveChanges();

                return Ok(new { message = "Comment deleted successfully" });
            // }
            // catch (Exception ex)
            // {
            //     return StatusCode(500, "Error deleting comment");
            // }
        }
    }
}