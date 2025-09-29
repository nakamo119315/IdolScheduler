// Application/Mappers/EventMapper.cs
using IdolScheduler.Application.Dtos;
using IdolScheduler.Domain.Events;
using IdolScheduler.Domain.ValueObjects;

namespace IdolScheduler.Application.Mappers;

public static class EventMapper
{
    public static EventDto ToDto(this Event e)
    {
        return new EventDto
        {
            Id = e.Id,
            Title = e.Title,
            Type = e.Type.ToString(),
            Start = e.Start,
            End = e.End,
            Location = e.Location == null ? null : new LocationDto
            {
                Name = e.Location.Name,
                Latitude = e.Location.Latitude,
                Longitude = e.Location.Longitude,
                Address = e.Location.Address
            },
            TicketLotteryInfo = e.TicketLotteryInfo == null ? null : new TicketLotteryInfoDto
            {
                Media = e.TicketLotteryInfo.Media,
                DurationHours = e.TicketLotteryInfo.DurationHours
            },
            PaymentDeadlineInfo = e.PaymentDeadlineInfo == null ? null : new PaymentDeadlineInfoDto
            {
                PaymentMethod = e.PaymentDeadlineInfo.PaymentMethod
            },
            ReleaseInfo = e.ReleaseInfo == null ? null : new ReleaseInfoDto
            {
                Category = e.ReleaseInfo.Category
            },
            LiveEventInfo = e.LiveEventInfo == null ? null : new LiveEventInfoDto
            {
                DurationHours = e.LiveEventInfo.DurationHours
            }
        };
    }

    public static Event ToDomain(this CreateTicketLotteryEventDto dto)
        => Event.CreateTicketLottery(
            dto.Title,
            dto.Start,
            dto.End,
            dto.Location?.ToDomain(),
            dto.Media,
            dto.DurationHours
        );

    public static Event ToDomain(this CreatePaymentDeadlineEventDto dto)
        => Event.CreatePaymentDeadline(
            dto.Title,
            dto.Start,
            dto.End,
            dto.Location?.ToDomain(),
            dto.PaymentMethod
        );

    public static Event ToDomain(this CreateReleaseEventDto dto)
        => Event.CreateRelease(
            dto.Title,
            dto.Start,
            dto.End,
            dto.Location?.ToDomain(),
            dto.Category
        );

    public static Event ToDomain(this CreateLiveEventDto dto)
        => Event.CreateLiveEvent(
            dto.Title,
            dto.Start,
            dto.End,
            dto.Location?.ToDomain(),
            dto.DurationHours
        );

    public static Location? ToDomain(this LocationDto? dto)
        => dto == null ? null : new Location(dto.Name, dto.Latitude, dto.Longitude, dto.Address);
}
