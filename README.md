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

## Estrutura

```
app/
  layout.js    # layout raiz (idioma pt-BR e título da página)
  page.js      # página de pesquisa Gugo
  globals.css  # estilos, incluindo o tema escuro
```

## Como rodar

É preciso ter o Node.js instalado.

```bash
npm install
npm run dev
```

Depois, abra http://localhost:3000 no navegador.

Outros comandos:

| Comando         | O que faz                                   |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Sobe o servidor de desenvolvimento          |
| `npm run build` | Gera a versão de produção                   |
| `npm run start` | Sobe a versão de produção (depois do build) |
| `npm test`      | Faz o build e roda os testes com o Vitest   |
