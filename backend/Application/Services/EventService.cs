namespace IdolScheduler.Application.Services;
using Domain.Events;
using Mappers;
using Dtos;

public class EventService
{
    private readonly IEventRepository _repository;

    public EventService(IEventRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<EventDto>> GetEventsAsync()
    {
        var resultEvent = await _repository.GetAllAsync();
        return resultEvent.Select(e => e.ToDto()).ToList();
    }

    public async Task AddEventAsync(Event e) => await _repository.AddAsync(e);
}
