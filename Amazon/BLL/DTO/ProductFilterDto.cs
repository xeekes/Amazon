using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.BLL.DTO
{
    public class ProductFilterDto
    {
        public int? CategoryId { get; set; }
        public bool IncludeSubcategories { get; set; } = true;
        public int? MinPrice { get; set; }
        public int? MaxPrice { get; set; }
        public string? Sort { get; set; }
        public List<int>? Rating { get; set; }
        public Dictionary<string, List<string>>? Filters { get; set; }
    }
}

