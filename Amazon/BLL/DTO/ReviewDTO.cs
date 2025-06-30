public class ReviewDTO
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int UserId { get; set; }
    public string Text { get; set; } = null!;
    public string Title { get; set; } = null!;
    public int Rating { get; set; }

    public string? UserName { get; set; }

    // ✅ Добавляем
    public List<string> Images { get; set; } = new();
}
