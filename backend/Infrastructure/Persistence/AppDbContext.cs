namespace IdolScheduler.Infrastructure.Persistence;
// Infrastructure/Persistence/AppDbContext.cs
using Microsoft.EntityFrameworkCore;
using IdolScheduler.Domain.Events;

public class AppDbContext : DbContext
{
    public DbSet<Event> Events => Set<Event>();

    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Event>(e =>
        {
            e.HasKey(ev => ev.Id);

            e.OwnsOne(ev => ev.TicketLotteryInfo);
            e.OwnsOne(ev => ev.PaymentDeadlineInfo);
            e.OwnsOne(ev => ev.ReleaseInfo);
            e.OwnsOne(ev => ev.LiveEventInfo);
            e.OwnsOne(ev => ev.Location, l =>
            {
                l.Property(x => x.Name);
                l.Property(x => x.Latitude);
                l.Property(x => x.Longitude);
                l.Property(x => x.Address);
            });

            e.Property(ev => ev.Title).IsRequired();
            e.Property(ev => ev.Type).HasConversion<string>();
        });
    }
}
