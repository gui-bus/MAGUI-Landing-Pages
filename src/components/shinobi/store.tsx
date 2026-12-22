"use client";

import { useState, type ReactNode } from "react";
import { flavors, products, type Flavor } from "./data";
import { ShinobiHeader } from "./header";
import { ShinobiClans } from "./clans";
import { ShinobiMotion } from "./motion";
import { ShinobiFlavorsSection } from "./flavors-section";
import { OrderPanel, ShinobiOrderSection } from "./order-section";
import { LabelPanel } from "./dialog";

type StoreProps = {
  children: ReactNode;
  manifesto: ReactNode;
  guide: ReactNode;
};

export function ShinobiStore({ children, manifesto, guide }: StoreProps) {
  const [amounts, setAmounts] = useState(() => products.map(() => 0));
  const [chosen, choose] = useState(1);
  const [panel, setPanel] = useState<Flavor | "order" | null>(null);
  const count = amounts.reduce((sum, n) => sum + n, 0);
  const close = () => setPanel(null);
  const open = () => setPanel("order");

  function change(index: number, delta: number) {
    setAmounts(previous => previous.map((n, i) => i === index ? Math.max(0, n + delta) : n));
  }

  function add(index: number, count = 1) {
    change(index, count);
    open();
  }

  return (
    <>
      <ShinobiHeader count={count} open={open} />
      <ShinobiMotion />
      {children}
      <ShinobiClans choose={choose} />
      <ShinobiFlavorsSection chosen={chosen} choose={choose} add={add} inspect={setPanel} />
      <section id="pedido" className="sn-collection" aria-label="Kit degustação, marca e dúvidas frequentes">
        <ShinobiOrderSection addKit={() => add(flavors.length)} />
        {manifesto}
        {guide}
      </section>
      {panel === "order" ? (
        <OrderPanel amounts={amounts} count={count} change={change} close={close} />
      ) : panel && <LabelPanel flavor={panel} close={close} />}
    </>
  );
}
