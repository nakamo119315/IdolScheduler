// Domain/Events/Event.cs
using IdolScheduler.Domain.ValueObjects;

namespace IdolScheduler.Domain.Events;

public class Event
{
    public int Id { get; private set; }
    public string Title { get; private set; }
    public EventType Type { get; private set; }
    public DateTime Start { get; private set; }
    public DateTime End { get; private set; }
    public Location? Location { get; private set; }

    // EventType ごとの詳細
    public TicketLotteryInfo? TicketLotteryInfo { get; private set; }
    public PaymentDeadlineInfo? PaymentDeadlineInfo { get; private set; }
    public ReleaseInfo? ReleaseInfo { get; private set; }
    public LiveEventInfo? LiveEventInfo { get; private set; }

    private Event()
    {
        Title = string.Empty;
    } // EF Core 用

    // Factory メソッドで EventType ごとの情報を作る
    public static Event CreateTicketLottery(string title, DateTime start, DateTime end, Location? location, string media, int durationHours)
        => new Event
        {
            Title = title,
            Type = EventType.TicketLottery,
            Start = start,
            End = end,
            Location = location,
            TicketLotteryInfo = new TicketLotteryInfo(media, durationHours)
        };

    public static Event CreatePaymentDeadline(string title, DateTime start, DateTime end, Location? location, string paymentMethod)
        => new Event
        {
            Title = title,
            Type = EventType.PaymentDeadline,
            Start = start,
            End = end,
            Location = location,
            PaymentDeadlineInfo = new PaymentDeadlineInfo(paymentMethod)
        };

    public static Event CreateRelease(string title, DateTime start, DateTime end, Location? location, string category)
        => new Event
        {
            Title = title,
            Type = EventType.Release,
            Start = start,
            End = end,
            Location = location,
            ReleaseInfo = new ReleaseInfo(category)
        };

    public static Event CreateLiveEvent(string title, DateTime start, DateTime end, Location? location, int durationHours)
        => new Event
        {
            Title = title,
            Type = EventType.LiveEvent,
            Start = start,
            End = end,
            Location = location,
            LiveEventInfo = new LiveEventInfo(durationHours)
        };
}

// EventType 用の Owned Entities
public class TicketLotteryInfo
{
    public string Media { get; private set; } = string.Empty;
    public int DurationHours { get; private set; }
    private TicketLotteryInfo() { } // EF
    public TicketLotteryInfo(string media, int durationHours)
    {
        Media = media;
        DurationHours = durationHours;
    }
}

public class PaymentDeadlineInfo
{
    public string PaymentMethod { get; private set; } = string.Empty;
    private PaymentDeadlineInfo() { }
    public PaymentDeadlineInfo(string paymentMethod) => PaymentMethod = paymentMethod;
}

public class ReleaseInfo
{
    public string Category { get; private set; } = string.Empty;
    private ReleaseInfo() { }
    public ReleaseInfo(string category) => Category = category;
}

public class LiveEventInfo
{
    public int DurationHours { get; private set; }
    private LiveEventInfo() { }
    public LiveEventInfo(int durationHours) => DurationHours = durationHours;
}
