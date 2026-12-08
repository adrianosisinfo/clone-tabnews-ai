"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca de confete em um pedaço separado do JavaScript, só no
// navegador, para não atrasar a primeira renderização da página
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [concluido, setConcluido] = useState(false);

  useEffect(() => {
    // Quando a animação termina, o listener sai junto com o canvas
    if (concluido) return;

    // Respeita quem pediu ao sistema para reduzir animações: nem baixa a biblioteca
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function atualizarTamanho() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }
    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [concluido]);

  // Só renderiza no navegador, depois de conhecer o tamanho da janela, e
  // desmonta o canvas de tela cheia quando todos os confetes já caíram
  if (!tamanho || concluido) return null;

  return (
    <ReactConfetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setConcluido(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
