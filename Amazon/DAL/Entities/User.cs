using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


    namespace Amazon.DAL.Entities
    {
        public class User
        {
            public int Id { get; set; }

            public string Name { get; set; } = null!;
            public string Surname { get; set; } = null!;
            public string Email { get; set; } = null!;
            public string PasswordHash { get; set; } = null!;
            public string Role { get; set; } = "User"; // "User" или "Admin"
        public string? Avatar { get; set; }



    }
}

