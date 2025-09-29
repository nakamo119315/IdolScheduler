namespace IdolScheduler.Application.Dtos;

public class EventDto
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Type { get; set; } = "";
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
    public LocationDto? Location { get; set; }

    public TicketLotteryInfoDto? TicketLotteryInfo { get; set; }
    public PaymentDeadlineInfoDto? PaymentDeadlineInfo { get; set; }
    public ReleaseInfoDto? ReleaseInfo { get; set; }
    public LiveEventInfoDto? LiveEventInfo { get; set; }
}
public class LocationDto
{
    public string Name { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public string Address { get; set; } = string.Empty;
}
public class TicketLotteryInfoDto
{
    public string Media { get; set; } = string.Empty;
    public int DurationHours { get; set; }
}

public class PaymentDeadlineInfoDto
{
    public string PaymentMethod { get; set; } = string.Empty;
}

public class ReleaseInfoDto
{
    public string Category { get; set; } = string.Empty;
}

public class LiveEventInfoDto
{
    public int DurationHours { get; set; }
}