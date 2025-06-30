using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.DAL.Entities
{
    public class Product
    {
        public int Id { get; set; }

        public string Name { get; set; } = null!;
        public string Description { get; set; } = null!;
        public decimal Price { get; set; }
        public string ImageUrl { get; set; } = null!;

        public int CategoryId { get; set; }
        public Category Category { get; set; } = null!;
        public ICollection<ProductAttribute> Attributes { get; set; } = new List<ProductAttribute>();
        public int SellerId { get; set; }
        public Seller Seller { get; set; } = null!;

        public decimal Discount { get; set; }  // в процентах, например 15.00
        public decimal Rating { get; set; }    // от 0 до 5
        public int ReviewsCount { get; set; }
        public bool IsTrending { get; set; }

        public ICollection<Review> Reviews { get; set; }

        public string Code { get; set; } = string.Empty;
        public int Amount { get; set; }
        public ICollection<ProductFeature> Features { get; set; } = new List<ProductFeature>();
        public ICollection<ProductDetail> Details { get; set; } = new List<ProductDetail>();
        public ICollection<ProductTag> Tags { get; set; } = new List<ProductTag>();
    }
}
