using System.ComponentModel.DataAnnotations;
namespace ProfileBook.API.Models
{

    public class Group
    {
        public int GroupId { get; set; }
        [Required]
        public string GroupName { get; set; } = "";
        public ICollection<GroupMember> Members { get; set; } = new List<GroupMember>();
    }

    public class GroupMember
    {
        public int GroupId { get; set; }
        public Group Group { get; set; } = null!;
        public int UserId { get; set; }
        public User User { get; set; } = null!;
    }
}
