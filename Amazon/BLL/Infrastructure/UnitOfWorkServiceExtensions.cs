using Microsoft.Extensions.DependencyInjection;
using Amazon.DAL.Interfaces;
using Amazon.DAL.Repositories;

namespace Amazon.BLL.Infrastructure
{
    public static class UnitOfWorkServiceExtensions
    {
        public static void AddUnitOfWorkService(this IServiceCollection services)
        {
            services.AddScoped<IUnitOfWork, UnitOfWork>();
        }
    }
}
