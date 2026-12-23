"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, PaperPlaneTilt, WhatsappLogo, X } from "@phosphor-icons/react/ssr";
import { currentQuestion, formats, results, total, type Answer } from "./project-guide";
import { ZoeRobot } from "./zoe-robot";
import { answerQuestion, type ProjectInfo, type Turn } from "./zoe-knowledge";
import { historyLimit, inputError, portfolioHref, questionLimit, whatsappUrl } from "./zoe-input";
import "./zoe.css";

const welcome = "Oi, sou a Zoe, assistente da MAGUI.studio! 👋 Como posso te ajudar hoje?";
const prompts = ["Quanto custa um site?", "Qual é o prazo de entrega?", "Como funciona o processo de criação?"];
const help = "Preciso de ajuda para decidir";
const skip = "Pular por enquanto";
const ZOE_OPEN_EVENT = "zoe:open";
const teasers = [
  "Oi! 👋 Posso te ajudar a imaginar sua nova página?",
  "Bateu alguma dúvida? Em um minutinho eu te guio por aqui!",
  "Tem uma ideia legal? 💡 Adoraria ajudar você a tirá-la do papel.",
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

export function Brief({ projects }: { projects: ProjectInfo[] }) {
  const thread = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLDivElement>(null);
  const focusAfterAdvance = useRef(false);
  const currentStage = useRef<HTMLDivElement>(null);
  const follow = useRef(true);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"name" | "menu" | "questions" | "project">("menu");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [fromQuestions, setFromQuestions] = useState(false);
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
  const name = values[0] ?? "";
  const askingName = mode === "name" || (mode !== "menu" && !name);
  const greeting = (fromQuestions ? "" : `Prazer, ${name}! 😊 `) + "O que você quer criar com a MAGUI.studio?";
  const intro = `Prazer, ${name}! 😊 Escreva sua dúvida ou escolha uma das perguntas abaixo.`;
  const fields = [
    { title: "Nome ou apelido", prompt: "Como você quer que eu te chame?", placeholder: "Seu nome ou apelido", limit: 80, auto: "nickname" },
    { title: "Empresa ou marca", prompt: "Qual é o nome da sua empresa ou marca?", placeholder: "Empresa ou marca", limit: 100, auto: "organization" },
    { title: "Instagram", prompt: "Tem um Instagram que a gente possa conhecer?", placeholder: "@perfil ou link", limit: 160, auto: "off" },
    { title: "Site atual", prompt: "E o site? Se já tiver um, pode me mandar o link.", placeholder: "www.seusite.com.br", limit: 250, auto: "url" },
    { title: "Minha ideia", prompt: guided ? "Quer acrescentar algum detalhe ou referência antes de falar com a equipe?" : "Me conta um pouco da sua ideia. O que você quer divulgar? Tem alguma referência ou prazo em mente?", placeholder: "Escreva sua ideia…", limit: 700, auto: "off" },
  ];
  const field = askingName ? fields[0] : format ? fields[values.length] : undefined;
  const limit = field?.limit ?? questionLimit;
  const error = inputError(draft, limit);
  const done = !!format && !field;
  const question = guided && !format ? currentQuestion(path) : null;
  const result = guided && path.length === total ? results[path[3].next as keyof typeof results] : null;
  const suggestion = result ? `💡 ${name}, minha sugestão é ${result.title}. ${result.reason}` : "";
  const last = turns.at(-1);
  const response = (turn?: Turn) => turn?.reply ?? intro;
  const showQuestions = mode === "questions" || fromQuestions;
  const message = askingName ? fields[0].prompt : mode === "menu" ? welcome : mode === "questions" ? response(last)
    : done ? `Tudo pronto, ${name}! 🎉 Organizei nossa conversa para você enviar à equipe pelo WhatsApp.`
    : field?.prompt ?? (question ? question.text : suggestion || greeting);
  const history = [
    ...(mode === "questions" || mode === "project" ? [[welcome, showQuestions ? "Tenho uma dúvida" : "Quero começar um projeto"]] : []),
    ...(name && !askingName && mode !== "menu" ? [[fields[0].prompt, name]] : []),
    ...(showQuestions ? turns.map((turn, i) => [response(turns[i - 1]), turn.text]) : []),
    ...(fromQuestions ? [[response(last), "Começar um projeto"]] : []),
    ...(guided || format ? [[greeting, guided ? help : format]] : []),
    ...path.map(answer => [answer.question, answer.labels.join(" · ")]),
    ...(result && format ? [[suggestion, "Usar esta sugestão"]] : []),
    ...values.slice(1).map((value, i) => [fields[i + 1].prompt, value || skip]),
  ];
  const writing = characters !== null;

  const openChat = useCallback(() => {
    setTeaserVisible(false);
    setStarted(true);
    setOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener(ZOE_OPEN_EVENT, openChat);
    return () => window.removeEventListener(ZOE_OPEN_EVENT, openChat);
  }, [openChat]);

  useEffect(() => {
    if (open || teaserDismissed) return;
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!started || !writing) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const tick = 32;
    let start: number | undefined;
    const timer = window.setInterval(() => {
      const now = performance.now();
      start ??= now + 420 - tick;
      const count = Math.floor((now - start) / (message.length > 90 ? 10 : 16));
      if (count >= message.length || reduced.matches) setCharacters(null);
      else if (count > 0) {
        // Keep emoji surrogate pairs together during the typing animation.
        setCharacters(/[\uD800-\uDBFF]/.test(message[count - 1]) ? count + 1 : count);
      }
    }, tick);
    return () => window.clearInterval(timer);
  }, [started, writing, message]);

  useLayoutEffect(() => {
    const body = thread.current;
    if (!body || !follow.current) return;
    if (mode === "questions" && last && currentStage.current) {
      const top = currentStage.current.getBoundingClientRect().top - body.getBoundingClientRect().top;
      body.scrollTop += top - 12;
    } else body.scrollTop = body.scrollHeight;
  }, [history.length, characters, message, mode, last]);

  useLayoutEffect(() => {
    if (!focusAfterAdvance.current) return;
    focusAfterAdvance.current = false;
    const input = composer.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
    (input ?? thread.current)?.focus({ preventScroll: true });
  });

  function advance(back = false) {
    follow.current = true;
    focusAfterAdvance.current = true;
    setCharacters(back ? null : 0);
    setSelected([]);
    setDraft("");
  }

  function goBack() {
    advance(true);
    if (mode === "menu") {
      setDraft(name);
      setMode("name");
    } else if (values.length > 1) {
      setDraft(values.at(-1) ?? "");
      setValues(values.slice(0, -1));
    } else if (format) setFormat("");
    else if (path.length) {
      const previous = path.slice(0, -1);
      if (currentQuestion(previous)?.exclusive) setSelected(path.at(-1)!.labels);
      setPath(previous);
    } else if (guided) setGuided(false);
    else {
      setMode(fromQuestions ? "questions" : "menu");
      setFromQuestions(false);
    }
  }

  function startProject() {
    setFromQuestions(mode === "questions");
    setMode("project");
    advance();
  }

  function ask(text: string) {
    if (writing || !text.trim()) return;
    const turn = answerQuestion(text.trim(), last, projects);
    setTurns([...turns, turn].slice(-historyLimit));
    advance();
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
    if (askingName && !value.trim()) return;
    if (mode === "name") {
      setMode("menu");
      setValues([value.trim()]);
      advance();
      return;
    }
    setValues([...values, value.trim()]);
    advance();
  }

  const context = showQuestions && last?.topic && "Minha dúvida: " + [last.context, last.text].filter(Boolean).join("\n");
  const contact = whatsappUrl(`Olá, MAGUI.studio! ${name ? `Pode me chamar de ${name}. ` : ""}${context || "Gostaria de falar com a equipe."}`);
  const whatsapp = [
    "Olá, MAGUI.studio! Gostaria de conversar sobre um projeto.",
    context,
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
  const stage = mode === "menu" ? "Boas-vindas" : askingName ? "Seu nome" : mode === "questions" ? "Tire suas dúvidas"
    : done ? "Tudo pronto" : field ? values.length === 4 ? "Sua ideia" : "Seu perfil"
    : question ? `Projeto · ${path.length + 1} de ${total}` : result ? "Minha sugestão" : "Seu projeto";

  return <div className="zoe-widget pointer-events-none fixed inset-x-0 bottom-5 z-70 mx-auto flex w-full max-w-440 flex-col items-end gap-3.5 px-5 md:bottom-7 md:px-7" data-open={open}>
    <div id="zoe-chat-window" className="zoe-widget-window" aria-hidden={!open}>
      <form className="mg-brief" aria-label="Conversa com a Zoe"
        onSubmit={event => {
          event.preventDefault();
          if (error) return;
          if (mode === "questions" && !askingName) ask(draft);
          else if (draft.trim()) submitField(draft);
        }}>
        <div className="zoe-bar">
          <ZoeRobot mood={writing ? "thinking" : done || result && !format ? "celebrate" : draft || selected.length ? "happy" : history.length ? "curious" : "hello"} />
          <div><strong>Zoe</strong><span>Assistente da MAGUI.studio</span></div>
          <div className="zoe-bar-actions">
            {(mode !== "menu" || !!name) && <button type="button" aria-label={mode === "menu" ? "Alterar nome" : mode === "questions" ? "Voltar ao menu" : "Voltar à pergunta anterior"} onClick={goBack}><ArrowLeft /></button>}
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
          <div ref={currentStage} className="zoe-progress">{stage}</div>
          <div className="sr-only" role="status" id="zoe-question">{writing ? "Zoe está digitando" : message}</div>
          <div className="zoe-message" data-answer={mode === "questions" && !!last} aria-hidden="true">
            {characters === 0 ? <span className="zoe-typing">Digitando <i /><i /><i /></span> : message.slice(0, characters ?? message.length)}
          </div>
          {!writing && mode === "menu" && <div className="zoe-answers">
            <button type="button" onClick={() => { setMode("questions"); advance(); }}>Tenho uma dúvida <ArrowRight /></button>
            <button type="button" onClick={startProject}>Quero começar um projeto <ArrowRight /></button>
            <Link href={contact} target="_blank" rel="noopener noreferrer">Falar com a equipe <WhatsappLogo /></Link>
          </div>}
          {!writing && mode === "questions" && !askingName && <>
            {!last?.topic && <div className="zoe-answers zoe-prompts">
              {prompts.map(prompt => <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}<ArrowRight /></button>)}
            </div>}
            {last?.topic === "portfolio" && <Link className="zoe-portfolio" href={portfolioHref(last.project?.href)}>
              {last.project ? `Ver projeto ${last.project.title}` : "Ver portfólio"} <ArrowRight />
            </Link>}
            {last && <div className="zoe-next">
              <button type="button" onClick={startProject}>Começar um projeto <ArrowRight /></button>
              <Link href={contact} target="_blank" rel="noopener noreferrer">{last.topic ? "Levar a dúvida ao WhatsApp" : "Falar com a equipe"} <WhatsappLogo /></Link>
            </div>}
          </>}
          {!writing && mode === "project" && !field && !done && <>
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
          {!writing && done && <>
            <Link className="mg-pill" href={whatsappUrl(whatsapp)}
              target="_blank" rel="noopener noreferrer"><WhatsappLogo /> Continuar no WhatsApp</Link>
            <p className="zoe-hint">Você confirma o envio no WhatsApp.</p>
          </>}
        </div>
        {(field || mode === "questions") && <div ref={composer} className="zoe-compose">
          {error && <p className="zoe-hint" role="alert">{error}</p>}
          {field && !askingName && <button type="button" disabled={writing} onClick={() => submitField("")}>{skip}<ArrowRight /></button>}
          <div>
            {field && values.length === 4 ?
              <textarea rows={3} aria-label={field.title} placeholder={field.placeholder} maxLength={field.limit}
                value={draft} onChange={e => setDraft(e.target.value)} /> :
              <input key={field?.title ?? "question"} aria-label={field?.title ?? "Sua dúvida"}
                placeholder={field?.placeholder ?? (last ? "Faça outra pergunta…" : "Escreva sua dúvida…")}
                maxLength={limit} autoComplete={field?.auto ?? "off"}
                inputMode={field?.auto === "url" ? "url" : "text"} enterKeyHint="send"
                autoCapitalize={!field ? "sentences" : values.length >= 2 ? "none" : "words"}
                value={draft} onChange={e => setDraft(e.target.value)} />}
            <button type="submit" aria-label={field ? "Enviar resposta" : "Enviar pergunta"} disabled={writing || !!error || !draft.trim()}><PaperPlaneTilt weight="fill" /></button>
          </div>
        </div>}
      </form>
    </div>
    {!open && !teaserDismissed && teaserVisible && (
      <div className="zoe-teaser" role="status">
        <button type="button" className="zoe-teaser-text" onClick={openChat}>
          {teasers[teaserIndex]}
        </button>
        <button type="button" className="zoe-teaser-close" aria-label="Dispensar aviso da Zoe" onClick={() => setTeaserDismissed(true)}>
          <X weight="bold" />
        </button>
      </div>
    )}
    <button type="button" className="zoe-launcher" aria-expanded={open} aria-controls="zoe-chat-window"
      aria-label={open ? "Fechar assistente Zoe" : "Conversar com a Zoe"} onClick={open ? () => setOpen(false) : openChat}>
      {open ? <X weight="bold" /> : <ZoeRobot mood={teaserVisible ? "happy" : "hello"} />}
    </button>
  </div>;
}

