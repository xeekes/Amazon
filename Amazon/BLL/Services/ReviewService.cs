using Amazon.BLL.DTO;
using Amazon.BLL.Infrastructure;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;

using AutoMapper;
public class ReviewService : IReviewService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ReviewService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ReviewDTO>> GetByProductIdAsync(int productId)
    {
        var reviews = await _unitOfWork.Reviews.GetAllAsync(
            predicate: r => r.ProductId == productId,
            include: q => q.Include(r => r.User)
        );

        return _mapper.Map<IEnumerable<ReviewDTO>>(reviews);
    }


    public async Task<ReviewDTO> GetByIdAsync(int id)
    {
        var review = await _unitOfWork.Reviews.GetByIdAsync(id);
        if (review == null)
            throw new ValidationException("Review not found", nameof(id));

        return _mapper.Map<ReviewDTO>(review);
    }

    public async Task AddReviewAsync(ReviewDTO reviewDto)
    {
        var review = _mapper.Map<Review>(reviewDto);
        await _unitOfWork.Reviews.AddAsync(review);
        await _unitOfWork.Save();

        await UpdateProductRating(reviewDto.ProductId);
    }

    public async Task UpdateProductRating(int productId)
    {
        var product = await _unitOfWork.Products.GetByIdAsync(productId);
        if (product == null) return;

        var reviews = await _unitOfWork.Reviews.GetAllAsync(r => r.ProductId == productId);
        product.Rating = (decimal)reviews.Average(r => Convert.ToDouble(r.Rating));


        await _unitOfWork.Save();
    }

    public async Task UpdateReviewAsync(ReviewDTO reviewDto)
    {
        var review = _mapper.Map<Review>(reviewDto);
        _unitOfWork.Reviews.Update(review);
        await _unitOfWork.Save();
    }

    public async Task DeleteReviewAsync(int id)
    {
        await _unitOfWork.Reviews.DeleteAsync(id);
        await _unitOfWork.Save();
    }

    public async Task<ReviewDTO> GetReviewAsync(int id)
    {
        var review = await _unitOfWork.Reviews.GetByIdAsync(id);
        if (review == null)
            throw new ArgumentException("Review not found", nameof(id));


        return _mapper.Map<ReviewDTO>(review);
    }
}
