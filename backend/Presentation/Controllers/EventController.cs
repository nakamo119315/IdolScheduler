// Presentation/Controllers/EventsController.cs
namespace IdolScheduler.Presentation.Controllers;
using Microsoft.AspNetCore.Mvc;
using Application.Services;
using Application.Dtos;
using Application.Mappers;
[ApiController]
[Route("api/[controller]")]
public class EventsController : ControllerBase
{
    private readonly EventService _service;

    public EventsController(EventService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EventDto>>> GetEvents()
    {
        var events = await _service.GetEventsAsync();
        return Ok(events);
    }
    
    [HttpPost("ticket-lottery")]
    public async Task<ActionResult> CreateTicketLottery([FromBody] CreateTicketLotteryEventDto dto)
    {
        var ev = dto.ToDomain();
        await _service.AddEventAsync(ev);
        return Ok();
    }

    [HttpPost("payment-deadline")]
    public async Task<ActionResult> CreatePaymentDeadline([FromBody] CreatePaymentDeadlineEventDto dto)
    {
        var ev = dto.ToDomain();
        await _service.AddEventAsync(ev);
        return Ok();
    }

    [HttpPost("release")]
    public async Task<ActionResult> CreateRelease([FromBody] CreateReleaseEventDto dto)
    {
        var ev = dto.ToDomain();
        await _service.AddEventAsync(ev);
        return Ok();
    }

    [HttpPost("live-event")]
    public async Task<ActionResult> CreateLiveEvent([FromBody] CreateLiveEventDto dto)
    {
        var ev = dto.ToDomain();
        await _service.AddEventAsync(ev);
        return Ok();
    }
}
