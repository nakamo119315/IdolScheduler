using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using IdolScheduler.Infrastructure.Persistence;
using IdolScheduler.Domain.Events;
using IdolScheduler.Application.Services;

namespace IdolScheduler.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        string connectionString)
    {
        // DbContext 登録
        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlite(connectionString));

        // ドメインリポジトリ登録
        services.AddScoped<IEventRepository, EventRepository>();

        // アプリケーションサービス登録
        services.AddScoped<EventService>();

        return services;
    }
}
