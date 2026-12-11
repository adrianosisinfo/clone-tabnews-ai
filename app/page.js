import Confete from "./componentes/Confete";

// Gera a página estática e a regenera em segundo plano no máximo a cada
// 60 segundos (ISR): o visitante recebe HTML pronto, sem esperar a API do TabNews
export const revalidate = 60;

// Tempo máximo de espera pela API, para uma lentidão dela não travar a página
const TEMPO_LIMITE_DA_API_MS = 3000;

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?strategy=new&per_page=1`,
      {
        next: { revalidate },
        signal: AbortSignal.timeout(TEMPO_LIMITE_DA_API_MS),
      },
    );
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
