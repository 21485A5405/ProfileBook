using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.Models
{
    public class Like
    {
        public int LikeId { get; set; }
        
        [Required]
        public int UserId { get; set; }
        public User User { get; set; } = null!;
        
        [Required]
        public int PostId { get; set; }
        public Post Post { get; set; } = null!;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}