import { consultar } from "../../../../infra/database";

// `server_version` pode trazer o pacote do sistema junto, como em
// "19.0 (Debian 19.0-2.pgdg13+1)", por isso o `split_part`
const CONSULTA_DE_STATUS = `
  SELECT
    split_part(current_setting('server_version'), ' ', 1) AS version,
    current_setting('max_connections')::int AS max_connections,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database()
        -- Ignora os processos internos do Postgres, como o autovacuum
        AND backend_type = 'client backend'
    ) AS opened_connections
`;

export async function GET() {
  const dataHoraAtual = new Date().toISOString();

  try {
    const { rows } = await consultar(CONSULTA_DE_STATUS);
    const [banco] = rows;

    return Response.json({
      updated_at: dataHoraAtual,
      dependencies: {
        database: {
          version: banco.version,
          max_connections: banco.max_connections,
          opened_connections: banco.opened_connections,
        },
      },
    });
  } catch (erro) {
    console.error("Falha ao consultar o status do banco de dados:", erro);

    return Response.json(
      {
        updated_at: dataHoraAtual,
        error: "O banco de dados está indisponível.",
      },
      { status: 503 },
    );
  }
}
