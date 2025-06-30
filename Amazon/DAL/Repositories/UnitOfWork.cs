using Amazon.DAL.Contexts;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Amazon.DAL.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly AmazonContext db;

        private Repository<Product> productsRepository;
        private Repository<Category> categoriesRepository;
        private Repository<User> usersRepository;
        private Repository<CartItem> cartItemsRepository;
        private Repository<Order> ordersRepository;
        private Repository<OrderItem> orderItemsRepository;
        private Repository<Seller> sellersRepository;
        private Repository<Review> reviewsRepository;
        private Repository<AttributeDefinition> attributeDefinitionsRepository;
        private Repository<ProductAttribute> productAttributesRepository;
        private Repository<Banner> bannersRepository;
        private Repository<ProductFeature> productFeaturesRepository;
        private Repository<ProductDetail> productDetailsRepository;
        private Repository<ProductTag> productTagsRepository;
        public UnitOfWork(AmazonContext context)
        {
            db = context;
        }

        public IRepository<Product> Products =>
            productsRepository ??= new Repository<Product>(db);

        public IRepository<Category> Categories =>
            categoriesRepository ??= new Repository<Category>(db);

        public IRepository<User> Users =>
            usersRepository ??= new Repository<User>(db);

        public IRepository<CartItem> CartItems =>
            cartItemsRepository ??= new Repository<CartItem>(db);

        public IRepository<Order> Orders =>
            ordersRepository ??= new Repository<Order>(db);

        public IRepository<OrderItem> OrderItems =>
            orderItemsRepository ??= new Repository<OrderItem>(db);

        public IRepository<Seller> Sellers =>
            sellersRepository ??= new Repository<Seller>(db);
        public IRepository<Review> Reviews =>
            reviewsRepository ??= new Repository<Review>(db);
        public IRepository<AttributeDefinition> AttributeDefinitions =>
    attributeDefinitionsRepository ??= new Repository<AttributeDefinition>(db);

        public IRepository<ProductAttribute> ProductAttributes =>
            productAttributesRepository ??= new Repository<ProductAttribute>(db);

        public IRepository<Banner> Banners =>
            bannersRepository ??= new Repository<Banner>(db);
        public IRepository<ProductFeature> ProductFeatures =>
            productFeaturesRepository ??= new Repository<ProductFeature>(db);
        public IRepository<ProductDetail> ProductDetails =>
            productDetailsRepository ??= new Repository<ProductDetail>(db);
        public IRepository<ProductTag> ProductTags =>
            productTagsRepository ??= new Repository<ProductTag>(db);
        public async Task Save()
        {
            await db.SaveChangesAsync();
        }
    }
}
