using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Amazon.BLL.DTO
{
    public class ReviewCreateWithImagesDTO
    {
        public int ProductId { get; set; }
        public string Title { get; set; } // если ты его отправляешь
        public string Text { get; set; }
        public int Rating { get; set; }
        public List<IFormFile>? Images { get; set; }
    }


}
