import { Client } from "pg";
import { afterAll, beforeAll, describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

function criarCliente() {
  return new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
}

async function buscarStatus() {
  const resposta = await fetch(`${urlBase}/api/v1/status`);
  return { resposta, corpo: await resposta.json() };
}

describe("GET /api/v1/status", () => {
  // Conexão direta com o banco, para conferir o que a rota responde
  const cliente = criarCliente();

  beforeAll(() => cliente.connect());
  afterAll(() => cliente.end());

  test("retorna 200 com a data e hora do momento da requisição", async () => {
    const antes = Date.now();
    const { resposta, corpo } = await buscarStatus();
    const depois = Date.now();

    expect(resposta.status).toBe(200);

    const dataHora = new Date(corpo.updated_at);
    expect(dataHora.toISOString()).toBe(corpo.updated_at);
    expect(dataHora.getTime()).toBeGreaterThanOrEqual(antes);
    expect(dataHora.getTime()).toBeLessThanOrEqual(depois);
  });

  test("retorna a versão e o máximo de conexões do banco", async () => {
    const versao = await cliente.query("SHOW server_version");
    const maximo = await cliente.query("SHOW max_connections");

    const { corpo } = await buscarStatus();

    expect(corpo.dependencies.database.version).toBe(
      versao.rows[0].server_version.split(" ")[0],
    );
    expect(corpo.dependencies.database.max_connections).toBe(
      Number(maximo.rows[0].max_connections),
    );
  });

  test("conta uma conexão a mais quando outra é aberta", async () => {
    const { corpo: antes } = await buscarStatus();

    const outroCliente = criarCliente();
    await outroCliente.connect();

    try {
      const { corpo: depois } = await buscarStatus();

      expect(depois.dependencies.database.opened_connections).toBe(
        antes.dependencies.database.opened_connections + 1,
      );
    } finally {
      await outroCliente.end();
    }
  });

  test("responde em JSON", async () => {
    await buscarStatus();
  });
});
