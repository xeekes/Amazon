using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.DAL.Entities
{
    public class AttributeDefinition
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;       // Например: Размер, RAM
        public string Type { get; set; } = "string";    // Тип: string, number, bool, select и т.д.

        public int CategoryId { get; set; }
        public Category Category { get; set; } = null!;
    }
}
