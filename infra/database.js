import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

function lerCredenciais() {
  // Na Vercel, a DATABASE_URL aponta para o banco da Neon
  if (process.env.DATABASE_URL) {
    const url = new URL(process.env.DATABASE_URL);

    // Exige SSL e confere o certificado do servidor, seja qual for o modo que
    // veio na URL. O `require`, padrão da Neon, deixará de conferir o
    // certificado na próxima versão do `pg`
    url.searchParams.set("sslmode", "verify-full");

    return { connectionString: url.toString() };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

function criarPool() {
  const pool = new Pool({
    ...lerCredenciais(),
    connectionTimeoutMillis: 5_000,
    // Sem este limite, uma consulta esperaria para sempre se o banco travasse
    query_timeout: 10_000,
    idleTimeoutMillis: 5_000,
  });

  // Sem este tratamento, a queda de uma conexão ociosa encerraria o servidor
  pool.on("error", (erro) => {
    console.error("Conexão ociosa com o banco de dados caiu:", erro);
  });

  // Na Vercel, espera as conexões ociosas fecharem antes de suspender a função.
  // Fora dela, não faz nada
  attachDatabasePool(pool);

  return pool;
}

// Guarda o pool no `globalThis` para que o recarregamento automático do
// `npm run dev` não crie um pool novo a cada alteração no código
globalThis.poolDoBanco ??= criarPool();

export function consultar(sql, valores) {
  return globalThis.poolDoBanco.query(sql, valores);
}
