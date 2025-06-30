using System.Linq.Expressions;

namespace Amazon.DAL.Interfaces
{
    public interface IRepository<T> where T : class
    {
        Task<IEnumerable<T>> GetAllAsync(
            Expression<Func<T, bool>>? predicate = null,
            Func<IQueryable<T>, IQueryable<T>>? include = null
        );

        Task<IEnumerable<T>> GetAllWithIncludeAsync(params Expression<Func<T, object>>[] includeProperties);



        Task<T?> GetByIdAsync(int id);
        Task<T?> GetByNameAsync(string name);
        Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate); // новое
        Task AddAsync(T item); // было Create
        void Update(T item);
        Task DeleteAsync(int id);
    }
}
