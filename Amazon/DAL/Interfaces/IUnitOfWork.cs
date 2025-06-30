using System.Threading.Tasks;
using Amazon.DAL.Entities;

namespace Amazon.DAL.Interfaces
{
    public interface IUnitOfWork
    {
        IRepository<Product> Products { get; }
        IRepository<Category> Categories { get; }
        IRepository<User> Users { get; }
        IRepository<CartItem> CartItems { get; }
        IRepository<Order> Orders { get; }
        IRepository<OrderItem> OrderItems { get; }
        IRepository<Seller> Sellers { get; }
        IRepository<Review> Reviews { get; }
        IRepository<Banner> Banners { get; }

        IRepository<ProductFeature> ProductFeatures { get; }
        IRepository<ProductDetail> ProductDetails { get; }
        IRepository<ProductTag> ProductTags { get; }

        IRepository<AttributeDefinition> AttributeDefinitions { get; }
        IRepository<ProductAttribute> ProductAttributes { get; }
        Task Save();
    }
}
