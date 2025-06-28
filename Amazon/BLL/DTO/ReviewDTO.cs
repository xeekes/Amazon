public class ReviewDTO
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int UserId { get; set; }
    public string Text { get; set; } = null!;
    public int Rating { get; set; }

    public string? UserName { get; set; } // опционально, если хочешь возвращать имя юзера
}
