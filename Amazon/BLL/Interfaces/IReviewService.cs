using Amazon.BLL.DTO;

namespace Amazon.BLL.Interfaces
{
    public interface IReviewService
    {
        Task<IEnumerable<ReviewDTO>> GetByProductIdAsync(int productId);
        Task<ReviewDTO> GetByIdAsync(int id); // ? Добавь эту строку
        Task AddReviewAsync(ReviewDTO dto);
        Task UpdateProductRating(int productId);
        Task UpdateReviewAsync(ReviewDTO dto);
        Task DeleteReviewAsync(int id);
    }
}
