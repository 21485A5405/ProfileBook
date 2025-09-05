using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.Models
{

    public class User
    {
        public int UserId { get; set; }
        [Required]
        public string Username { get; set; } = "";

        [Required]
        public string PasswordHash { get; set; } = "";
        public string Role { get; set; } = "User";
        public string? ProfileImage { get; set; }

        public ICollection<Post> Posts { get; set; } = new List<Post>();
        public ICollection<Message> SentMessages { get; set; } = new List<Message>();
        public ICollection<Message> ReceivedMessages { get; set; } = new List<Message>();
        public ICollection<GroupMember> GroupMemberships { get; set; } = new List<GroupMember>();
        public ICollection<Report> ReportsAgainst { get; set; } = new List<Report>();
        public ICollection<Report> ReportsBy { get; set; } = new List<Report>();
        public ICollection<Like> Likes { get; set; } = new List<Like>();
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    }
}