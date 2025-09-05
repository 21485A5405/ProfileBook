using System.ComponentModel.DataAnnotations;
namespace ProfileBook.API.Models
{

    public class Report
    {
        public int ReportId { get; set; }
        [Required]
        public int ReportedUserId { get; set; }
        public User ReportedUser { get; set; } = null!;
        [Required]
        public int ReportingUserId { get; set; }
        public User ReportingUser { get; set; } = null!;
        [Required]
        public string Reason { get; set; } = "";
        public DateTime TimeStamp { get; set; } = DateTime.UtcNow;
    }
}