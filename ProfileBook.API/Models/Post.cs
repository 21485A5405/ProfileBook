using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
namespace ProfileBook.API.Models
{

    public class Post
    {
        public int PostId { get; set; }
        [Required]
        public int UserId { get; set; }
        public User User { get; set; } = null!;
        [Required]
        public string Content { get; set; } = "";
        public string? PostImage { get; set; }
        public string Status { get; set; } = "Pending";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<Like> Likes { get; set; } = new List<Like>();
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
        
        [NotMapped]
        public int LikeCount { get; set; }
        [NotMapped]
        public int CommentCount { get; set; }
        [NotMapped]
        public bool IsLikedByCurrentUser { get; set; }
    }
}
