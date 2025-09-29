namespace IdolScheduler.Domain.ValueObjects;
public sealed class Location
{
    public string Name { get; }
    public double Latitude { get; }
    public double Longitude { get; }
    public string Address { get; }

    public Location(string name, double latitude, double longitude, string address)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("場所名は必須です", nameof(name));

        // 緯度は -90〜90
        if (latitude < -90 || latitude > 90)
            throw new ArgumentOutOfRangeException(nameof(latitude), "緯度は -90〜90 の範囲で指定してください");

        // 経度は -180〜180
        if (longitude < -180 || longitude > 180)
            throw new ArgumentOutOfRangeException(nameof(longitude), "経度は -180〜180 の範囲で指定してください");

        Name = name;
        Latitude = latitude;
        Longitude = longitude;
        Address = address;
    }

    public override bool Equals(object? obj)
    {
        if (obj is not Location other) return false;
        return Name == other.Name &&
               Latitude == other.Latitude &&
               Longitude == other.Longitude &&
               Address == other.Address;
    }

    public override int GetHashCode() =>
        HashCode.Combine(Name, Latitude, Longitude, Address);
}
