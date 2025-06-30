using Amazon.DAL.Contexts;
using Amazon.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

public class Repository<T> : IRepository<T> where T : class
{
    private readonly AmazonContext db;
    private readonly DbSet<T> dbSet;

    public Repository(AmazonContext context)
    {
        db = context;
        dbSet = db.Set<T>();
    }
    public async Task<IEnumerable<T>> GetAllWithIncludeAsync(params Expression<Func<T, object>>[] includeProperties)
    {
        IQueryable<T> query = db.Set<T>();
        foreach (var includeProperty in includeProperties)
        {
            query = query.Include(includeProperty);
        }
        return await query.ToListAsync();
    }


    public async Task<IEnumerable<T>> GetAllAsync(
        Expression<Func<T, bool>>? predicate = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null)
    {
        IQueryable<T> query = db.Set<T>();

        if (predicate != null)
            query = query.Where(predicate);

        if (include != null)
            query = include(query);

        return await query.ToListAsync();
    }



    public async Task<T?> GetByIdAsync(int id)
    {
        return await dbSet.FindAsync(id);
    }

    public async Task<T?> GetByNameAsync(string name)
    {
        var prop = typeof(T).GetProperty("Name");
        if (prop == null) return null;

        var all = await dbSet.ToListAsync();
        return all.FirstOrDefault(x => prop.GetValue(x)?.ToString() == name);
    }

    public async Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate)
    {
        return await dbSet.Where(predicate).ToListAsync();
    }

    public async Task AddAsync(T item)
    {
        await dbSet.AddAsync(item);
    }

    public void Update(T item)
    {
        db.Entry(item).State = EntityState.Modified;
    }

    public async Task DeleteAsync(int id)
    {
        var entity = await GetByIdAsync(id);
        if (entity != null)
            dbSet.Remove(entity);
    }
}
