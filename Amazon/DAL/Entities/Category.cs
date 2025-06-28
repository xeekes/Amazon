using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.DAL.Entities
{
    public class Category
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public ICollection<AttributeDefinition> Attributes { get; set; } = new List<AttributeDefinition>();
        public ICollection<Product> Products { get; set; } = new List<Product>();

        public string? Description { get; set; } // Новое поле
        public string? ImageUrl { get; set; }    // Новое поле
        public Category? Parent { get; set; }
        public int? ParentId { get; set; }
        public ICollection<Category> Subcategories { get; set; } = new List<Category>();

    }

}
