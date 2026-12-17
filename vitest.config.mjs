import { defineConfig } from "vitest/config";

// O `next start` roda em modo de produção e não lê o `.env.development`. Aqui as
// variáveis chegam tanto ao servidor quanto aos testes
process.loadEnvFile(".env.development");

// Garante que os testes usem sempre o banco local, mesmo que exista uma
// DATABASE_URL no ambiente ou num `.env.local`. Vazia, e não apagada, porque o
// Next.js só deixa de ler do arquivo as variáveis que já estão definidas
process.env.DATABASE_URL = "";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção antes dos testes e o desliga no fim
    globalSetup: ["tests/server.js"],
    // Os arquivos de teste usam o mesmo banco, então rodam um de cada vez
    fileParallelism: false,
  },
});
