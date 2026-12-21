"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDownRight, Scissors, Smiley, UserCircle, Armchair } from "@phosphor-icons/react";

const menu = [
  { name: "Corte de cabelo", icon: Scissors, text: "Aparar as pontas ou mudar o visual? Você escolhe o comprimento e combina com a equipe o uso da tesoura ou da máquina." },
  { name: "Corte infantil", icon: Smiley, text: "Apresentamos a capa e o pente à criança. Uma pessoa de confiança pode acompanhar cada etapa, com pausas sempre que preciso." },
  { name: "Barba", icon: UserCircle, text: "Aparamos a barba e ajustamos o contorno. Antes de começar, conversamos sobre o toque no rosto e o som da máquina." },
  { name: "Visita de familiarização", icon: Armchair, text: "Conheça o salão, sente na cadeira e veja os materiais. Você pode deixar o corte para outro dia." },
];

const Selection = createContext<{service: string; select: (name: string) => void} | null>(null);

export function HavenSelection({ children }: { children: ReactNode }) {
  const [service, select] = useState("");
  return <Selection.Provider value={{ service, select }}>{children}</Selection.Provider>;
}

export function useHavenService() {
  const value = useContext(Selection);
  if (!value) throw new Error("Missing HavenSelection");
  return value;
}

export function HavenServiceMenu() {
  const { select } = useHavenService();
  return (
    <section id="servicos" className="hn-catalog">
      <div className="hn-wrap">
        <h2>Nossos serviços</h2>
        {menu.map(({ name, icon: Icon, text }) => (
          <Link href="#conversar" key={name} onClick={() => select(name)} aria-label={`Planejar visita para ${name.toLowerCase()}`}>
            <Icon weight="light" />
            <h3>{name}</h3>
            <p>{text}</p>
            <ArrowDownRight />
          </Link>
        ))}
      </div>
    </section>
  );
}
