import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("Página inicial", () => {
  test("retorna 200 e mostra o texto 'Em Construção'", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    // Procura no <h1>, e não no HTML inteiro, porque o <title> da página
    // também contém "Em Construção"
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("Endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
