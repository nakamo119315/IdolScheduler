namespace IdolScheduler.Domain.Events;

public interface IEventRepository
{
    Task<Event?> GetByIdAsync(int id);
    Task<List<Event>> GetAllAsync();
    Task AddAsync(Event e);
    Task UpdateAsync(Event e);
    Task DeleteAsync(int id);
}
