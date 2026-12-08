import Confete from "./componentes/Confete";

// Lê o total a cada acesso, sem cache
export const dynamic = "force-dynamic";

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(`${URL_TABNEWS}/api/v1/contents?strategy=new&per_page=1`, {
      cache: "no-store",
    });
    if (!resposta.ok) return null;

    // A API informa o total no cabeçalho de paginação. A estratégia "new"
    // conta todos os conteúdos; a padrão ("relevant") conta só os em destaque.
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao">
      <Confete />

      <h1>Em Construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>

      <p className="total">
        {total === null ? (
          "Não foi possível obter o total de conteúdos publicados no TabNews."
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        )}
      </p>

      <a href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
