"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowsDownUp, Bed, CaretDown, Heart, MagnifyingGlass, ArrowUpRight, Check, MapPin, X, Ruler, WhatsappLogo } from "@phosphor-icons/react";
import { formatPrice, caioProperties, caioWhatsappHref } from "./data";
import s from "./page.module.css";

function Apartment({ home, saved, toggle }: {
  home: typeof caioProperties[number];
  saved: boolean;
  toggle: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  const move = (by: number) => setIndex(i => (i + by + home.photos.length) % home.photos.length);
  function gallery(expanded: boolean) {
    return (
    <div className={s.photos}>
      {home.photos.map((photo, i) => (
        <Image key={photo.src} src={`/images/caio-nunes/${photo.src}.webp`} alt={photo.alt}
          fill sizes={expanded ? "(max-width: 900px) 96vw, 56vw" : "(max-width: 760px) 95vw, (max-width: 1240px) 44vw, 29vw"} aria-hidden={i !== index} />
      ))}
      <button className={s.save} aria-label={`Favoritar ${home.name}`} aria-pressed={saved}
        onClick={event => {
          event.currentTarget.dataset.feedback = saved ? "remove" : "save";
          toggle();
        }}
        onAnimationEnd={event => {
          if (event.target !== event.currentTarget) delete event.currentTarget.dataset.feedback;
        }}>
        <Heart weight={saved ? "fill" : "regular"} />
      </button>
      <span aria-live="polite">{index + 1} / {home.photos.length}</span>
      <div>
        <button aria-label={`Foto anterior de ${home.name}`} onClick={() => move(-1)}><ArrowLeft /></button>
        <button aria-label={`Próxima foto de ${home.name}`} onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </div>
    );
  }
  const specs = <><span><Ruler />{home.area} m²</span><span><Bed />{home.bedrooms} {home.bedrooms === 1 ? "quarto" : "quartos"}</span></>;
  return <article className={s.listing}>
    {gallery(false)}
    <div className={s.name}>
      <div><p>{home.district} · {home.city}</p><h3>{home.name}</h3></div>
      <strong>{formatPrice(home.price)}</strong>
    </div>
    <div className={s.specs}>
      {specs}
      <button aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Conhecer melhor <ArrowUpRight aria-hidden />
      </button>
    </div>
    {open && <dialog ref={dialog} className={s.detail} aria-labelledby={home.id}
      onClose={() => setOpen(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}>
      <div className={s.sheet}>
        <button className={s.dismiss} aria-label="Fechar detalhes" onClick={() => dialog.current?.close()}><X size={22} /></button>
        {gallery(true)}
        <div className={s.summary}>
          <p className={s.label}>{home.id}</p>
          <h3 id={home.id}>{home.name}</h3>
          <p className={s.address}><MapPin size={19} />{home.district} · {home.city}</p>
          <div className={s.specs}>{specs}</div>
          <p>{home.description}</p>
          <strong>{formatPrice(home.price)}</strong>
          <Link className={s.button} href={caioWhatsappHref(`Oi, Caio! Gostaria de conhecer o ${home.name} (${home.id}) em ${home.city}. Podemos combinar uma visita?`)} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo /> Conversar sobre este apê
          </Link>
        </div>
      </div>
    </dialog>}
  </article>;
}

const orders = { default: "Destaques", low: "Menor preço", high: "Maior preço", area: "Maior área" };
type Order = keyof typeof orders;

function SortMenu({ order, change }: { order: Order; change: (value: Order) => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (!menu.current) return;
    menu.current.open = false;
    menu.current.querySelector("summary")?.focus();
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (menu.current && !menu.current.contains(e.target as Node)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return <details ref={menu} className={s.order}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
    onKeyDown={e => { if (e.key === "Escape") close(); }}>
    <summary aria-label={`Ordenar imóveis por ${orders[order]}`}>
      <ArrowsDownUp size={18} />{orders[order]}<CaretDown size={14} />
    </summary>
    <div>
      {(Object.keys(orders) as Order[]).map(value =>
        <button key={value} aria-pressed={value === order} onClick={() => { change(value); close(); }}>
          {orders[value]}{order === value && <Check size={16} />}
        </button>)}
    </div>
  </details>;
}
const cities = ["Todos", ...new Set(caioProperties.map(home => home.city))];
const storageKey = "caio-nunes:favoritos";
const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/-/g, "");

function readFavorites() {
  try { return localStorage.getItem(storageKey); }
  catch { return null; }
}

function subscribeFavorites(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(storageKey, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(storageKey, notify);
  };
}

function parseFavorites(raw: string | null) {
  try {
    const ids = JSON.parse(raw ?? "[]");
    if (Array.isArray(ids)) return caioProperties.filter(home => ids.includes(home.id)).map(home => home.id);
  } catch { /* Ignore invalid stored data. */ }
  return [];
}

export function CaioPropertiesSection() {
  const [city, setCity] = useState("Todos");
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState("");
  const [rooms, setRooms] = useState(0);
  const [order, setOrder] = useState<Order>("default");
  const [onlySaved, setOnlySaved] = useState(false);
  const stored = useSyncExternalStore(subscribeFavorites, readFavorites, () => null);
  const [localSelection, setLocalSelection] = useState<string[] | null>(null);
  const saved = localSelection ?? parseFavorites(stored);

  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setLocalSelection(null);
      window.dispatchEvent(new Event(storageKey));
    } catch {
      setLocalSelection(next);
    }
  }

  function reset() {
    setCity("Todos");
    setQuery("");
    setBudget("");
    setRooms(0);
    setOrder("default");
    setOnlySaved(false);
  }

  const terms = normalize(query.trim()).split(/\s+/);
  const shown = caioProperties.filter(home => {
    const text = normalize([home.name, home.district, home.city, home.id].join(" "));
    return terms.every(term => text.includes(term))
      && (city === "Todos" || home.city === city)
      && (!budget || home.price <= Number(budget))
      && (!rooms || home.bedrooms === rooms)
      && (!onlySaved || saved.includes(home.id));
  });
  if (order === "low") shown.sort((a, b) => a.price - b.price);
  if (order === "high") shown.sort((a, b) => b.price - a.price);
  if (order === "area") shown.sort((a, b) => b.area - a.area);

  return <section id="imoveis" className={s.section} aria-labelledby="caio-listings">
    <div className={s.heading}>
      <div><p className={s.label}>Imóveis à venda</p><h2 id="caio-listings">Encontre seu apê</h2></div>
      <button className={s.favorites} aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}>
        <Heart size={20} weight={onlySaved ? "fill" : "regular"} /> Favoritos ({saved.length})
      </button>
    </div>
    <search className={s.filters} aria-label="Buscar imóveis">
      <div><label htmlFor="caio-query">Localização ou imóvel</label>
        <span><MagnifyingGlass size={22} />
          <input id="caio-query" type="search" value={query} placeholder="Bairro, cidade, nome ou código" onChange={e => setQuery(e.target.value)} />
          {query && <button aria-label="Limpar busca" onClick={() => setQuery("")}><X /></button>}
        </span>
      </div>
      <div><label htmlFor="caio-price">Preço máximo</label>
        <span><b aria-hidden>R$</b>
          <input id="caio-price" inputMode="numeric" placeholder="Sem limite" value={budget ? Number(budget).toLocaleString("pt-BR") : ""}
            onChange={e => setBudget(e.target.value.replace(/\D/g, "").slice(0, 9))} />
          {budget && <button aria-label="Limpar preço" onClick={() => setBudget("")}><X /></button>}
        </span>
      </div>
      <fieldset>
        <legend>Quartos</legend>
        <div>{[0, 1, 2, 3].map(n =>
          <button key={n} aria-pressed={rooms === n} onClick={() => setRooms(n)}>{n || "Todos"}</button>)}
        </div>
      </fieldset>
    </search>
    <div className={s.toolbar}>
      <div className={s.pills} role="group" aria-label="Filtrar por região">
        {cities.map(item =>
          <button key={item} aria-pressed={city === item} onClick={() => setCity(item)}>{item}</button>)}
      </div>
      <SortMenu order={order} change={setOrder} />
    </div>
    <div className={s.results}>
      <p role="status">{shown.length === 1 ? "1 opção para conhecer" : `${shown.length} opções para conhecer`}</p>
      {(query || city !== "Todos" || budget || rooms > 0 || onlySaved || order !== "default") &&
        <button onClick={reset}><X size={16} /> Limpar filtros</button>}
    </div>
    {shown.length > 0 ? <div className={s.grid}>
      {shown.map(home => <Apartment key={home.id} home={home} saved={saved.includes(home.id)} toggle={() => toggle(home.id)} />)}
    </div> : <div className={s.empty}>
      <h3>{onlySaved && !saved.length ? "Você ainda não tem favoritos" : "Nenhum apê com esses filtros"}</h3>
      <p>{onlySaved && !saved.length ? "Use o coração nas fotos para guardar os imóveis que você gostar." : "Experimente outro bairro ou aumente o preço máximo."}</p>
      <button className={s.button} onClick={reset}>Ver todos os imóveis <ArrowRight /></button>
    </div>}
  </section>;
}
