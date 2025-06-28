using Amazon.DAL.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.BLL.DTO
{
    public class CategoryDTO
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;

        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public Category? Parent { get; set; }
        public ICollection<Category> Subcategories { get; set; } = new List<Category>();
    }
}
