using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.BLL.DTO
{
    public class ProductDTO
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Description { get; set; } = null!;
        public decimal Price { get; set; }
        public string ImageUrl { get; set; } = null!;

        public int CategoryId { get; set; }
        public string? CategoryName { get; set; }

        public decimal Discount { get; set; }
        public decimal Rating { get; set; }
        public int ReviewsCount { get; set; }
        public string Code { get; set; } = null!;
        public int Amount { get; set; }
        public List<ProductAttributeDTO> Attributes { get; set; } = new();
        public List<ProductFeatureDTO> Features { get; set; } = new();
        public List<ProductDetailDTO> Details { get; set; } = new();
        public List<ProductTagDTO> Tags { get; set; } = new();

    }

}
