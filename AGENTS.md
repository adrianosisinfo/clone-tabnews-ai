# AGENTS.md

## Sobre o projeto

Projeto de estudo: um clone do [TabNews](https://www.tabnews.com.br/) feito com Next.js.

## Stack

- Next.js com App Router (pasta `app/`)
- JavaScript, sem TypeScript
- PostgreSQL 19.0 no Docker (`compose.yaml`), com as credenciais locais em `.env.development`

## Comandos

- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build`: build de produção
- `npm run start`: sobe o build de produção
- `npm run banco:sobe`: sobe o banco de dados local e espera ele ficar pronto
- `npm run banco:para`: para o banco de dados local, sem apagar os dados
- `npm test`: sobe o banco, faz o build e roda os testes com o Vitest
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier

## Convenções

- Escrever em português do Brasil: textos da interface, nomes de variáveis e funções, comentários, README e mensagens de commit.
- Exceção: os nomes de arquivos e pastas ficam, de preferência, em inglês (ex.: `infra/database.js`).
- Exceção: os campos das respostas da API ficam em inglês e em `snake_case` (ex.: `updated_at`).
- Mensagens de commit no imperativo, na 3ª pessoa (ex.: "Adiciona página de cadastro").

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de dados de verdade, sem mocks.
- Os testes ficam em `tests/`, e os das rotas de API seguem o caminho da rota (ex.: `/api/v1/status` em `tests/api/v1/status.test.js`).
