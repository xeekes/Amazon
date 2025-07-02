using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.BLL.DTO
{
    public class UserDTO
    {
        public string Name { get; set; }
        public string Surname { get; set; }

        public int Id { get; set; }
        public string Email { get; set; } = null!;
        public string Role { get; set; } = null!;
        public string? Avatar { get; set; } 


    }
}
