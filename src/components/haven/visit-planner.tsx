"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { havenWhatsappHref, havenWhatsappMessage } from "./data";
import { useHavenReducedMotion } from "./motion-preference";

const preferences = [
  "Quero combinar pausas",
  "Vou com alguém de confiança",
  "Quero conhecer o espaço antes",
  "Quero conversar sobre os materiais",
];

export function HavenVisitPlanner() {
  const [selected, setSelected] = useState<string[]>([]);
  const reduced = useHavenReducedMotion();
  const whatsapp = new URL(havenWhatsappHref);
  const message = selected.length
    ? `${havenWhatsappMessage} Para a minha visita: ${selected.join("; ")}.`
    : havenWhatsappMessage;
  whatsapp.searchParams.set("text", message);

  return (
    <div className="hn-planner">
      <div className="hn-planner-intro"><p className="hn-eyebrow">O próximo encontro pode ser o seu</p><h2 data-hn-heading>Tudo começa<br />com uma<br /><em>boa conversa.</em></h2><p>Escolha o que faz sentido para a sua visita. São pontos de partida para conversar, não regras para o seu atendimento.</p><span className="hn-planner-note">Você não precisa explicar tudo de uma vez.</span></div>
      <div className="hn-preference-panel"><h3>Como podemos acolher você?</h3><p>Marque quantas opções quiser.</p><div className="hn-preferences" role="group" aria-label="Preferências para a visita">{preferences.map(preference => <button key={preference} type="button" aria-pressed={selected.includes(preference)} onClick={() => setSelected(current => current.includes(preference) ? current.filter(item => item !== preference) : [...current, preference])}><span aria-hidden="true">{selected.includes(preference) ? "✓" : "+"}</span>{preference}</button>)}</div><motion.div className="hn-planner-summary" aria-live="polite" key={selected.join("|")} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.2 }}><p>{selected.length ? `${selected.length} ${selected.length === 1 ? "preferência selecionada" : "preferências selecionadas"}. Vamos conversar sobre ${selected.length === 1 ? "ela" : "elas"}.` : "Se preferir, pode começar só com um oi."}</p></motion.div><Link href={whatsapp.toString()} target="_blank" rel="noreferrer" className="hn-button">Conversar no WhatsApp</Link><p className="hn-planner-privacy">Você pode revisar a mensagem no WhatsApp antes de enviar.</p></div>
    </div>
  );
}
