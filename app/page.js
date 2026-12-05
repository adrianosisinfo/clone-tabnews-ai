"use client";

import { useEffect, useState } from "react";

const MENSAGEM = "Estamos trabalhando na sua pesquisa, aguarde um sinal de fumaça.";

export default function Home() {
  const [termo, setTermo] = useState("");
  const [resposta, setResposta] = useState("");
  const [escuro, setEscuro] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("escuro", escuro);
  }, [escuro]);

  function pesquisar() {
    setResposta(termo.trim() ? MENSAGEM : "");
  }

  return (
    <>
      <button
        type="button"
        role="switch"
        aria-checked={escuro}
        aria-label="Modo escuro"
        className="alternar-tema"
        onClick={() => setEscuro(!escuro)}
      >
        <span className="trilho" />
      </button>

      <div className="logo" aria-label="Gugo">
        <span>G</span><span>u</span><span>g</span><span>o</span>
      </div>

      {/* Enter não envia: a resposta só aparece pelos botões */}
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="search-box">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#9aa0a6" aria-hidden="true">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <input
            type="text"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            autoComplete="off"
            autoFocus
            aria-label="Pesquisar"
          />
        </div>
        <div className="buttons">
          <button type="button" onClick={pesquisar}>Pesquisa</button>
          <button type="button" onClick={pesquisar}>Estou com sorte</button>
        </div>
      </form>

      <p id="resposta" aria-live="polite">{resposta}</p>
    </>
  );
}
