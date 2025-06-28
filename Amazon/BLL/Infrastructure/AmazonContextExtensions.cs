using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using Amazon.DAL.Contexts;


namespace Amazon.BLL.Infrastructure
{
    public static class AmazonContextExtensions
    {
        public static void AddAmazonContext(this IServiceCollection services, string connection)
        {
            services.AddDbContext<AmazonContext>(options => options.UseSqlServer(connection));
        }
    }
}
