using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Amazon.DAL.Entities;
using System.Text.Json;

namespace Amazon.DAL.Configurations
{
    public class ReviewConfiguration : IEntityTypeConfiguration<Review>
    {
        public void Configure(EntityTypeBuilder<Review> builder)
        {
            builder.HasKey(r => r.Id);

            builder.Property(r => r.Images)
    .HasConversion(
        v => JsonSerializer.Serialize(v ?? new List<string>(), (JsonSerializerOptions?)null),
        v => string.IsNullOrEmpty(v) ? new List<string>() : JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions?)null)
    )
    .HasColumnType("TEXT");

        }
    }
}
