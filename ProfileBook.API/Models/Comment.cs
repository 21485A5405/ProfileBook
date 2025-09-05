using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.Models
{
    public class Comment
    {
        public int CommentId { get; set; }
        
        [Required]
        public int UserId { get; set; }
        public User User { get; set; } = null!;
        
        [Required]
        public int PostId { get; set; }
        public Post Post { get; set; } = null!;
        
        [Required]
        [MaxLength(500)]
        public string Content { get; set; } = "";
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}