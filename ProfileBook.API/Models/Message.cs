using System.ComponentModel.DataAnnotations;
namespace ProfileBook.API.Models
{

    public class Message
    {
        public int MessageId { get; set; }
        [Required]
        public int SenderId { get; set; }
        public User Sender { get; set; } = null!;
        [Required]
        public int ReceiverId { get; set; }
        public User Receiver { get; set; } = null!;
        [Required]
        public string MessageContent { get; set; } = "";
        public DateTime TimeStamp { get; set; } = DateTime.UtcNow;
    }
}
