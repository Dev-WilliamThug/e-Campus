namespace ECampus.Services.Communes
{
   
    public interface IMotDePasseService
    {

        string Hasher(string motDePasse);

        bool Verifier(string hashStocke, string motDePasse);
    }
}