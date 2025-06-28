using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.BLL.DTO
{
    public class ProductAttributeDTO
    {
        public int AttributeDefinitionId { get; set; }
        public string Value { get; set; } = null!;
    }
}
