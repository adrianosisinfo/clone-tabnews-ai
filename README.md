# clone-tabnews-ai

Projeto de estudo: um clone do [TabNews](https://www.tabnews.com.br/) feito com Next.js.

## Estado atual

O clone ainda está no começo. Por enquanto, a única página é uma pesquisa de brincadeira no estilo Google, chamada **Gugo**. Ela foi criada para dar início ao projeto e testar o deploy, e não faz parte do TabNews em si.

### O que a página Gugo faz

- Mostra o logo "Gugo" com as letras coloridas.
- Tem um campo de busca e os botões **Pesquisa** e **Estou com sorte**.
- Nenhum dos botões pesquisa de verdade. Se houver texto no campo, aparece a mensagem _"Estamos trabalhando na sua pesquisa, aguarde um sinal de fumaça."_
- Apertar Enter não faz nada: a mensagem só aparece pelos botões.
- Um botão no canto da tela liga e desliga o **modo escuro**.

## Tecnologias

- [Next.js](https://nextjs.org/) 16.2.12, com App Router
- React 19.3.1
- CSS puro (`app/globals.css`)
- [PostgreSQL](https://www.postgresql.org/) 19.0, rodando no Docker

## Estrutura

```
app/
  api/v1/status/route.js  # rota de status do banco de dados
  layout.js               # layout raiz (idioma pt-BR e título da página)
  page.js                 # página de pesquisa Gugo
  globals.css             # estilos, incluindo o tema escuro
infra/
  database.js             # conexão com o banco de dados
tests/                    # testes E2E
```

## API

### `GET /api/v1/status`

Retorna a data e hora atual (em UTC) e a situação do banco de dados:

```json
{
  "updated_at": "2026-11-27T19:01:08.123Z",
  "dependencies": {
    "database": {
      "version": "19.0",
      "max_connections": 100,
      "opened_connections": 1
    }
  }
}
```

Se o banco estiver fora do ar, a resposta é `503`, com a mensagem no campo `error`.

## Como rodar

É preciso ter o Node.js instalado.

```bash
npm install
npm run dev
```

Depois, abra http://localhost:3000 no navegador.

### Banco de dados local

É preciso ter o Docker instalado.

```bash
npm run banco:sobe
```

O Postgres fica disponível em `localhost:5432`, com as credenciais do arquivo `.env.development`. Elas são aplicadas só na criação do banco: para trocá-las depois, apague os dados com `docker compose down -v` e suba o banco de novo.

### Ambientes

| Ambiente        | Onde roda                     | Banco de dados                       |
| --------------- | ----------------------------- | ------------------------------------ |
| Desenvolvimento | Sua máquina e o CI            | Postgres no Docker                   |
| Homologação     | Preview da Vercel, em cada PR | Uma branch da Neon por branch do Git |
| Produção        | Deploy da `main` na Vercel    | Branch principal da Neon             |

Na Vercel, a conexão usa a variável `DATABASE_URL`, criada pela [integração gerenciada pela Neon](https://neon.com/docs/guides/neon-managed-vercel-integration). O projeto precisa ser criado no painel da Neon, porque os bancos criados pela Vercel não permitem escolher o Postgres 19.

A conexão pela `DATABASE_URL` sempre usa SSL e confere o certificado do servidor (`sslmode=verify-full`), mesmo que a URL peça outro modo. Por isso, ela não serve para o Postgres do Docker, que roda sem SSL.

Sem a `DATABASE_URL`, valem as variáveis `POSTGRES_*`. O `npm run dev` e o `npm test` leem essas variáveis do `.env.development`, mas o `npm run start` não. Para testar o build de produção com o banco local:

```bash
node --env-file=.env.development node_modules/next/dist/bin/next start
```

Outros comandos:

| Comando              | O que faz                                               |
| -------------------- | ------------------------------------------------------- |
| `npm run dev`        | Sobe o servidor de desenvolvimento                      |
| `npm run build`      | Gera a versão de produção                               |
| `npm run start`      | Sobe a versão de produção (depois do build)             |
| `npm run banco:sobe` | Sobe o banco de dados local                             |
| `npm run banco:para` | Para o banco, sem apagar os dados                       |
| `npm test`           | Sobe o banco, faz o build e roda os testes com o Vitest |
