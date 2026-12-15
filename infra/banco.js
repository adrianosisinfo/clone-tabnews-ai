import { Pool } from "pg";

function criarPool() {
  const pool = new Pool({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5_000,
  });

  // Sem este tratamento, a queda de uma conexão ociosa encerraria o servidor
  pool.on("error", (erro) => {
    console.error("Conexão ociosa com o banco de dados caiu:", erro);
  });

  return pool;
}

// Guarda o pool no `globalThis` para que o recarregamento automático do
// `npm run dev` não crie um pool novo a cada alteração no código
globalThis.poolDoBanco ??= criarPool();

export function consultar(sql, valores) {
  return globalThis.poolDoBanco.query(sql, valores);
}
