using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using System.Text;
using System.Threading.Tasks;
using Amazon.DAL.Entities;
using Amazon.DAL.Configurations;
namespace Amazon.DAL.Contexts
{
    public class AmazonContext : DbContext
    {

        public DbSet<Product> Products { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<CartItem> CartItems { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        public DbSet<Seller> Sellers { get; set; }
        public DbSet<Banner> Banners { get; set; }
        public DbSet<ProductFeature> ProductFeatures { get; set; }
        public DbSet<ProductDetail> ProductDetails { get; set; }
        public DbSet<ProductTag> ProductTags { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {

            // Отключаем каскадное удаление у ProductAttribute → Product
            modelBuilder.Entity<ProductAttribute>()
                .HasOne(pa => pa.Product)
                .WithMany(p => p.Attributes)
                .HasForeignKey(pa => pa.ProductId)
                .OnDelete(DeleteBehavior.Restrict); // или .NoAction

            // Можно добавить аналогично для AttributeDefinition, если нужно
            modelBuilder.Entity<ProductAttribute>()
                .HasOne(pa => pa.AttributeDefinition)
                .WithMany()
                .HasForeignKey(pa => pa.AttributeDefinitionId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Category>()
                .HasMany(c => c.Subcategories)
                .WithOne(c => c.Parent)
                .HasForeignKey(c => c.ParentId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.ApplyConfiguration(new ReviewConfiguration());

            base.OnModelCreating(modelBuilder);


        }


        public DbSet<Review> Reviews { get; set; }
        public DbSet<AttributeDefinition> AttributeDefinitions { get; set; }
        public DbSet<ProductAttribute> ProductAttributes { get; set; }
        public AmazonContext(DbContextOptions<AmazonContext> options)
                   : base(options)
        {
      
        }
    }

}
