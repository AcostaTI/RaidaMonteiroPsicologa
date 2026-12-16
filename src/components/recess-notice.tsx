"use client";

import { useEffect, useRef } from "react";
import { TreePine, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import s from "./recess-notice.module.css";

/**
 * Modal de aviso de recesso, aberto a cada carregamento da página.
 *
 * Usa o <dialog> nativo: `showModal()` já prende o foco, fecha com Esc e
 * devolve o foco ao fechar, sem biblioteca.
 */
export function RecessNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { enabled, start, end, greeting } = siteConfig.recess;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  if (!enabled) return null;

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="recesso-titulo"
      aria-describedby="recesso-texto"
      className={s.dialog}
      /* O conteúdo cobre todo o dialog, então só o clique no fundo tem ele como alvo. */
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className={s.content}>
        <button type="button" aria-label="Fechar aviso" onClick={close} className={s.close}>
          <X size={24} aria-hidden="true" />
        </button>
        <span className={s.icon}>
          <TreePine size={36} aria-hidden="true" />
        </span>
        <h2 id="recesso-titulo" className={s.title}>
          Estamos de recesso
        </h2>
        <div id="recesso-texto" className={s.text}>
          <p>
            Do dia <time dateTime={start.iso}>{start.label}</time>, com retorno em{" "}
            <time dateTime={end.iso}>{end.label}</time>.
          </p>
          <p className={s.greeting}>{greeting}</p>
        </div>
        <button type="button" onClick={close} className={s.confirm}>
          Entendi
        </button>
      </div>
    </dialog>
  );
}
