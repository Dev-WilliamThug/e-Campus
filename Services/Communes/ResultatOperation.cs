// Services/Commune/ResultatOperation.cs
namespace ECampus.Services.Communes;

public class ResultatOperation
{
    public bool Succes { get; init; }
    public string Message { get; init; } = string.Empty;

    public static ResultatOperation Ok(string message) => new() { Succes = true, Message = message };
    public static ResultatOperation Echec(string message) => new() { Succes = false, Message = message };
}