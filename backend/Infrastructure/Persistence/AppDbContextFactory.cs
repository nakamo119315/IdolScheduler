// Infrastructure/Persistence/AppDbContextFactory.cs
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace IdolScheduler.Infrastructure.Persistence
{
    /// <summary>
    /// EF Core ツール用に設計時 DbContext を作るファクトリ
    /// </summary>
    public class AppDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
    {
        public AppDbContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<AppDbContext>();

            // SQLite の場合の接続文字列
            optionsBuilder.UseSqlite("Data Source=IdolScheduler.db");

            return new AppDbContext(optionsBuilder.Options);
        }
    }
}
