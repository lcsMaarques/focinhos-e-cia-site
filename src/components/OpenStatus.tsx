"use client";

import { useSyncExternalStore } from "react";
import { horarios } from "@/content/site";

// Hora de Juiz de Fora, independente do fuso do visitante.
function agoraEmJF() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((x) => [x.type, x.value]),
  );
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  return { dia, hhmm: `${p.hour}:${p.minute}` };
}

export function status(dia: number, hhmm: string) {
  const h = horarios.find((x) => x.dia === dia);
  return h && hhmm >= h.abre && hhmm < h.fecha ? `Aberto agora, até ${h.fecha}` : "Fechado agora";
}

const semInscricao = () => () => {};

// Lista de horários com o dia de hoje marcado; status calculado só no cliente (evita divergência de hidratação).
export function Horarios() {
  // shortcut: lido uma vez ao renderizar, não atualiza sozinho se a página ficar aberta na virada do horário.
  const chave = useSyncExternalStore(semInscricao, () => { const a = agoraEmJF(); return `${a.dia}|${a.hhmm}`; }, () => null);
  const agora = chave ? { dia: Number(chave.split("|")[0]), hhmm: chave.split("|")[1] } : null;
  const texto = agora && status(agora.dia, agora.hhmm);
  return (
    <>
      <p className="status" aria-live="polite" data-aberto={texto?.startsWith("Aberto") || undefined}>
        {texto ?? "\u00a0"}
      </p>
      <dl className="horarios">
        {horarios.map((h) => (
          <div key={h.dia} aria-current={agora?.dia === h.dia ? "date" : undefined}>
            <dt>{h.nome}</dt>
            <dd>{h.abre.replace(":00", "h")} às {h.fecha.replace(":", "h")}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
