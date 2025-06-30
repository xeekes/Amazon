// DAL.Entities/Review.cs
using Amazon.DAL.Entities;

public class Review
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string Text { get; set; } = null!;
    public string Title { get; set; }
    public int Rating { get; set; }
    public int UserId { get; set; }

    public Product Product { get; set; } = null!;
    public User User { get; set; } = null!;
    public List<string> Images { get; set; } = new();
}
