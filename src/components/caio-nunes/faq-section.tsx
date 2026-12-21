"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { caioWhatsappHref } from "./data";
import s from "./page.module.css";
const topics=[
 {label:"Primeiros passos",question:"Posso conversar sem saber se consigo comprar?",answer:"Pode. A nossa primeira conversa é para entender seu momento, suas prioridades e o que você precisa organizar. Não é preciso chegar com todas as respostas."},
 {label:"Entrada",question:"Preciso ter toda a entrada agora?",answer:"A entrada varia conforme o imóvel, o seu perfil e as condições da operação. Eu ajudo a organizar o orçamento e as perguntas que você deve levar para a análise financeira."},
 {label:"Financiamento",question:"Quem aprova o meu financiamento?",answer:"A instituição financeira faz a análise e define as condições. Meu papel é explicar as etapas, ajudar na organização das informações e acompanhar as dúvidas durante a compra."},
 {label:"MCMV",question:"Todo imóvel entra no Minha Casa, Minha Vida?",answer:"Não. As regras do programa, o enquadramento do imóvel e o perfil de quem compra precisam ser verificados. Podemos olhar juntos para essas possibilidades antes de avançar."},
];
export function CaioFaqSection(){
 const [active,setActive]=useState(0);
 const tabs=useRef<(HTMLButtonElement|null)[]>([]);
 const reduced=useReducedMotion();
 function move(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const next=event.key==="ArrowRight"?(index+1)%topics.length:event.key==="ArrowLeft"?(index+topics.length-1)%topics.length:event.key==="Home"?0:event.key==="End"?topics.length-1:null;
  if(next===null)return;event.preventDefault();setActive(next);tabs.current[next]?.focus();
 }
 return <section id="duvidas" className={s.faq}>
   <p className={s.label}>Perguntas frequentes</p>
   <h2>Vamos tirar as dúvidas?</h2>
   <div className={s.pills} role="tablist" aria-label="Assuntos sobre a primeira compra">
     {topics.map((topic,i) => <button key={topic.label} role="tab" id={`caio-topic-${i}`}
       aria-selected={active===i} tabIndex={active===i?0:-1} aria-controls="caio-answer"
       ref={node => {tabs.current[i] = node;}} onClick={() => setActive(i)}
       onKeyDown={event => move(event,i)}>{topic.label}</button>)}
   </div>
   <div id="caio-answer" role="tabpanel" tabIndex={0} aria-labelledby={`caio-topic-${active}`}>
     <AnimatePresence mode="wait" initial={false}>
       <motion.div key={active} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.14}}>
         <h3>{topics[active].question}</h3>
         <p>{topics[active].answer}</p>
       </motion.div>
     </AnimatePresence>
   </div>
   <Link className={s.link} href={caioWhatsappHref()} target="_blank" rel="noopener noreferrer">Fazer outra pergunta ↗</Link>
 </section>;
}
