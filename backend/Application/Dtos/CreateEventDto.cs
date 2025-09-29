namespace IdolScheduler.Application.Dtos;
public class CreateTicketLotteryEventDto
{
    public string Title { get; set; } = string.Empty;
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
    public LocationDto? Location { get; set; }
    public string Media { get; set; } = string.Empty;
    public int DurationHours { get; set; }
}

public class CreatePaymentDeadlineEventDto
{
    public string Title { get; set; } = string.Empty;
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
    public LocationDto? Location { get; set; }
    public string PaymentMethod { get; set; } = string.Empty;
}

public class CreateReleaseEventDto
{
    public string Title { get; set; } = string.Empty;
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
    public LocationDto? Location { get; set; }
    public string Category { get; set; } = string.Empty;
}

public class CreateLiveEventDto
{
    public string Title { get; set; } = string.Empty;
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
    public LocationDto? Location { get; set; }
    public int DurationHours { get; set; }
}

