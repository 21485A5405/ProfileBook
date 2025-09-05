using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.DTOs
{
    public class CommentCreateDto
    {
        [Required]
        public int PostId { get; set; }
        
        [Required]
        [MaxLength(500)]
        public string Content { get; set; } = "";
    }
}