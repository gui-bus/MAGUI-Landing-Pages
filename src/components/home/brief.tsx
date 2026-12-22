"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, PaperPlaneTilt, WhatsappLogo, X } from "@phosphor-icons/react/ssr";
import { currentQuestion, formats, results, total, type Answer } from "./project-guide";
import { ZoeRobot } from "./zoe-robot";
import "./zoe.css";

const greeting = "Oi, sou a Zoe! O que você quer criar com a MAGUI.studio?";
const help = "Preciso de ajuda para decidir";
const skip = "Pular por enquanto";
const ZOE_OPEN_EVENT = "zoe:open";
const teasers = [
  "Oi! Posso te ajudar a imaginar sua nova página?",
  "Bateu alguma dúvida? Em um minutinho eu te guio por aqui!",
  "Tem uma ideia legal? Adoraria ouvir e tirar do papel com você.",
  "Vem conversar comigo! Vamos encontrar o formato ideal para o seu projeto.",
];

export function OpenZoeButton({ label = "Conversar com a Zoe" }: { label?: string }) {
  return (
    <button
      type="button"
      className="mg-pill"
      onClick={() => window.dispatchEvent(new Event(ZOE_OPEN_EVENT))}
    >
      {label} <ArrowUpRight />
    </button>
  );
}

export function Brief() {
  const thread = useRef<HTMLDivElement>(null);
  const follow = useRef(true);
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [teaserIndex, setTeaserIndex] = useState(0);
  const [teaserVisible, setTeaserVisible] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const [characters, setCharacters] = useState<number | null>(0);
  const [guided, setGuided] = useState(false);
  const [path, setPath] = useState<Answer[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [format, setFormat] = useState("");
  const [values, setValues] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const firstName = values[0]?.split(/\s+/)[0];
  const fields = [
    { title: "Nome", prompt: "Como posso te chamar?", placeholder: "Seu nome", limit: 80, auto: "name" },
    { title: "Empresa ou marca", prompt: (firstName ? `Prazer, ${firstName}! ` : "") + "Qual é o nome da sua empresa ou marca?", placeholder: "Empresa ou marca", limit: 100, auto: "organization" },
    { title: "Instagram", prompt: "Tem um Instagram que a gente possa conhecer?", placeholder: "@perfil ou link", limit: 160, auto: "off" },
    { title: "Site atual", prompt: "E já tem um site? Se tiver, me manda o link.", placeholder: "www.seusite.com.br", limit: 250, auto: "url" },
    { title: "Minha ideia", prompt: guided ? "Quer acrescentar algum detalhe ou referência antes de falar com a equipe?" : "Me conta um pouco da sua ideia. O que você quer divulgar? Tem alguma referência ou prazo em mente?", placeholder: "Escreva sua ideia…", limit: 700, auto: "off" },
  ];
  const field = format ? fields[values.length] : undefined;
  const done = !!format && !field;
  const question = guided && !format ? currentQuestion(path) : null;
  const result = guided && path.length === total ? results[path[3].next as keyof typeof results] : null;
  const suggestion = result ? `Minha sugestão é ${result.title}. ${result.reason}` : "";
  const message = done ? "Tudo pronto! Vou deixar nossa conversa organizada para você enviar à equipe pelo WhatsApp."
    : field?.prompt ?? question?.text ?? (suggestion || greeting);
  const history = [
    ...(guided || format ? [[greeting, guided ? help : format]] : []),
    ...path.map(answer => [answer.question, answer.labels.join(" · ")]),
    ...(result && format ? [[suggestion, "Usar esta sugestão"]] : []),
    ...values.map((value, i) => [fields[i].prompt, value || skip]),
  ];
  const writing = characters !== null;

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(ZOE_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(ZOE_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open || teaserDismissed) {
      setTeaserVisible(false);
      return;
    }
    let hideTimer: number;
    let nextTimer: number;
    const show = (delay: number) => {
      nextTimer = window.setTimeout(() => {
        setTeaserVisible(true);
        hideTimer = window.setTimeout(() => {
          setTeaserVisible(false);
          setTeaserIndex(i => (i + 1) % teasers.length);
          show(14000);
        }, 6500);
      }, delay);
    };
    show(4000);
    return () => {
      window.clearTimeout(nextTimer);
      window.clearTimeout(hideTimer);
    };
  }, [open, teaserDismissed]);

  useEffect(() => {
    if (!open) return;
    setStarted(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!started || !writing) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now() + 420;
    const timer = window.setInterval(() => {
      const count = Math.floor((performance.now() - start) / (message.length > 90 ? 10 : 16));
      if (count >= message.length || reduced.matches) setCharacters(null);
      else if (count > 0) setCharacters(count);
    }, 32);
    return () => window.clearInterval(timer);
  }, [started, writing, message]);

  useLayoutEffect(() => {
    const body = thread.current;
    if (body && follow.current) body.scrollTop = body.scrollHeight;
  }, [history.length, characters]);

  function advance(back = false) {
    follow.current = true;
    setCharacters(back ? null : 0);
    setSelected([]);
    setDraft("");
    thread.current?.focus({ preventScroll: true });
  }

  function goBack() {
    advance(true);
    if (values.length) {
      setDraft(values.at(-1) ?? "");
      setValues(values.slice(0, -1));
    } else if (format) setFormat("");
    else if (path.length) {
      const previous = path.slice(0, -1);
      if (currentQuestion(previous)?.exclusive) setSelected(path.at(-1)!.labels);
      setPath(previous);
    } else setGuided(false);
  }

  function answer(labels: string[], next: Answer["next"]) {
    if (!question) return;
    setPath([...path, { question: question.text, topic: question.topic, labels, next }]);
    advance();
  }

  function respond(label: string) {
    if (!question) {
      if (label === help) setGuided(true);
      else if (label === "Refazer perguntas") setPath([]);
      else setFormat(result?.title ?? label);
      advance();
      return;
    }
    const exclusive = question.exclusive;
    if (!exclusive) {
      answer([label], question.options.find(([option]) => option === label)![1]);
      return;
    }
    setSelected(current => {
      if (current.includes(label)) return current.filter(value => value !== label);
      if (label === exclusive) return [label];
      return [...current.filter(value => value !== exclusive), label];
    });
  }

  function submitField(value: string) {
    if (!field || writing) return;
    setValues([...values, value.trim()]);
    advance();
  }

  const whatsapp = [
    "Olá, MAGUI.studio! Gostaria de conversar sobre um projeto.",
    values.slice(0, 4).map((value, i) => {
      const text = i === 2 && /^[\w.]+$/.test(value) ? "@" + value : value;
      return value && `*${fields[i].title}:* ${text}`;
    }).filter(Boolean).join("\n"),
    `*Tipo de projeto:* ${format}`,
    guided && "*O que procuro:*\n" + path.map(a => `• *${a.topic}:* ${a.labels.join(", ")}`).join("\n"),
    values[4] && `*Minha ideia*\n${values[4]}`,
  ].filter(Boolean).join("\n\n");

  const options = question ? question.options.map(([label]) => label)
    : result ? ["Usar esta sugestão", "Refazer perguntas"] : [...formats, help];
  const multiple = !!question?.exclusive;
  const stage = done ? "Tudo pronto" : field ? values.length === 4 ? "Sua ideia" : "Seu perfil"
    : question ? `Projeto · ${path.length + 1} de ${total}` : result ? "Minha sugestão" : "Seu projeto";

  return <div className="zoe-widget pointer-events-none fixed inset-x-0 bottom-5 z-70 mx-auto flex w-full max-w-440 flex-col items-end gap-3.5 px-5 md:bottom-7 md:px-7" data-open={open}>
    <div id="zoe-chat-window" className="zoe-widget-window" aria-hidden={!open}>
      <form className="mg-brief" aria-label="Conversa com a Zoe"
        onSubmit={event => { event.preventDefault(); if (draft.trim()) submitField(draft); }}>
        <div className="zoe-bar">
          <ZoeRobot mood={writing ? "thinking" : done || result && !format ? "celebrate" : draft || selected.length ? "happy" : history.length ? "curious" : "hello"} />
          <div><strong>Zoe</strong><span>Assistente da MAGUI.studio</span></div>
          <div className="zoe-bar-actions">
            {!!history.length && <button type="button" aria-label="Voltar à pergunta anterior" onClick={goBack}><ArrowLeft /></button>}
            <button type="button" aria-label="Fechar conversa com a Zoe" onClick={() => setOpen(false)}><X /></button>
          </div>
        </div>
        <div className="zoe-thread" ref={thread} tabIndex={0} role="region" aria-label="Histórico da conversa"
          onScroll={({ currentTarget: el }) => {
            follow.current = el.scrollHeight - el.clientHeight - el.scrollTop < 32;
          }}>
          {history.map(([prompt, reply], i) => <div key={i} className="zoe-turn">
            <div className="zoe-message"><span className="sr-only">Zoe: </span>{prompt}</div>
            <div className="zoe-reply"><span className="sr-only">Você: </span>{reply}</div>
          </div>)}
          <div className="zoe-progress">{stage}</div>
          <div className="sr-only" role="status" id="zoe-question">{writing ? "Zoe está digitando" : message}</div>
          <div className="zoe-message" aria-hidden="true">
            {characters === 0 ? <span className="zoe-typing">Digitando <i /><i /><i /></span> : message.slice(0, characters ?? message.length)}
          </div>
          {!writing && !field && !done && <>
            {multiple && <p className="zoe-hint">Pode escolher mais de uma opção.</p>}
            <div className="zoe-answers" data-start={!guided} role="group" aria-labelledby="zoe-question">
              {options.map(label => {
                const checked = selected.includes(label);
                return <button key={label} type="button" aria-pressed={multiple ? checked : undefined}
                  onClick={() => respond(label)}>
                  {multiple && <span>{checked && <Check weight="bold" />}</span>}
                  {label}{!multiple && <ArrowRight />}
                </button>;
              })}
            </div>
            {multiple && <button className="mg-pill" type="button" disabled={!selected.length}
              onClick={() => answer(selected, path[3].next)}>Continuar {selected.length > 0 && `(${selected.length})`} <ArrowRight /></button>}
          </>}
          {!writing && field && <div className="zoe-compose">
            <div>
              {values.length === 4 ?
                <textarea rows={3} aria-label={field.title} placeholder={field.placeholder} maxLength={field.limit}
                  value={draft} onChange={e => setDraft(e.target.value)} /> :
                <input key={field.title} aria-label={field.title} placeholder={field.placeholder} maxLength={field.limit}
                  autoComplete={field.auto} inputMode={field.auto === "url" ? "url" : "text"}
                  autoCapitalize={values.length >= 2 ? "none" : "words"} enterKeyHint="send"
                  value={draft} onChange={e => setDraft(e.target.value)} />}
              <button type="submit" aria-label="Enviar resposta" disabled={!draft.trim()}><PaperPlaneTilt weight="fill" /></button>
            </div>
            <button type="button" onClick={() => submitField("")}>{skip}<ArrowRight /></button>
          </div>}
          {!writing && done && <>
            <Link className="mg-pill" href={`https://wa.me/5512981847553?text=${encodeURIComponent(whatsapp)}`}
              target="_blank" rel="noopener noreferrer"><WhatsappLogo /> Continuar no WhatsApp</Link>
            <p className="zoe-hint">Você confirma o envio no WhatsApp.</p>
          </>}
        </div>
      </form>
    </div>
    {!open && teaserVisible && (
      <div className="zoe-teaser" role="status">
        <button type="button" className="zoe-teaser-text" onClick={() => setOpen(true)}>
          {teasers[teaserIndex]}
        </button>
        <button type="button" className="zoe-teaser-close" aria-label="Dispensar aviso da Zoe" onClick={() => setTeaserDismissed(true)}>
          <X weight="bold" />
        </button>
      </div>
    )}
    <button type="button" className="zoe-launcher" aria-expanded={open} aria-controls="zoe-chat-window"
      aria-label={open ? "Fechar assistente Zoe" : "Conversar com a Zoe"} onClick={() => setOpen(current => !current)}>
      {open ? <X weight="bold" /> : <ZoeRobot mood={teaserVisible ? "happy" : "hello"} />}
    </button>
  </div>;
}

