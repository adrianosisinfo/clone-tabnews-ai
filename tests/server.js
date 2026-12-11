import { spawn } from "node:child_process";

// Porta diferente da 3000 para não conflitar com o `npm run dev`
const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30_000;

let servidor;

async function esperarServidor() {
  const inicio = Date.now();

  while (Date.now() - inicio < TEMPO_LIMITE_MS) {
    if (servidor.exitCode !== null) {
      throw new Error("O servidor do Next.js encerrou antes de ficar pronto.");
    }

    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

export async function setup({ provide }) {
  // Sem esta verificação, os testes rodariam contra outro servidor
  // que já estivesse ocupando a porta
  const portaOcupada = await fetch(URL_BASE).then(
    () => true,
    () => false,
  );
  if (portaOcupada) {
    throw new Error(
      `A porta ${PORTA} já está em uso. Libere-a e rode de novo.`,
    );
  }

  // `detached` cria um grupo de processos próprio, para que o teardown
  // consiga encerrar o `next start` junto com os processos filhos dele
  servidor = spawn("npx", ["next", "start", "--port", String(PORTA)], {
    detached: true,
    stdio: "ignore",
  });

  await esperarServidor();
  provide("urlBase", URL_BASE);
}

export async function teardown() {
  if (!servidor || servidor.exitCode !== null) return;

  const encerrado = new Promise((resolver) => servidor.once("exit", resolver));
  // O sinal negativo envia o SIGTERM para o grupo de processos inteiro
  process.kill(-servidor.pid, "SIGTERM");
  await encerrado;
}
