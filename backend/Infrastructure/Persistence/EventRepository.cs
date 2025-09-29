using Microsoft.EntityFrameworkCore;
using IdolScheduler.Domain.Events;

namespace IdolScheduler.Infrastructure.Persistence;

public class EventRepository : IEventRepository
{
    private readonly AppDbContext _db;

    public EventRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Event?> GetByIdAsync(int id) => await _db.Events.FindAsync(id);

    public async Task<List<Event>> GetAllAsync() => await _db.Events.ToListAsync();

    public async Task AddAsync(Event e)
    {
        _db.Events.Add(e);
        await _db.SaveChangesAsync();
    }

    public async Task UpdateAsync(Event e)
    {
        _db.Events.Update(e);
        await _db.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id)
    {
        var e = await _db.Events.FindAsync(id);
        if (e != null)
        {
            _db.Events.Remove(e);
            await _db.SaveChangesAsync();
        }
    }
}
