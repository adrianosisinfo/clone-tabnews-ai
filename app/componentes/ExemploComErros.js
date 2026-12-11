"use client";

import { useState } from "react";

// Arquivo de teste do CI: tem um erro de ESLint e outro de Prettier de propósito.

// Erro do ESLint (react-hooks/rules-of-hooks): hook chamado dentro de um if.
export default function ExemploComErros({ mostrar }) {
  if (mostrar) {
    const [contador] = useState(0);
    return <p>{contador}</p>;
  }
  return null;
}

// Erro do Prettier: aspas simples, espaços sobrando e falta de ponto e vírgula.
export const mensagem   =   'Olá, TabNews'
