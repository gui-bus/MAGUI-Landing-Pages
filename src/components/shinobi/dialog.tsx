import { X } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Flavor } from "./data";

type DialogProps = {
  title: string;
  close: () => void;
  children: ReactNode;
};

export function ShinobiDialog({ title, close, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog ref={ref} className="sn-dialog" aria-labelledby="sn-title"
      onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div>
        <div className="sn-bar">
          <h2 id="sn-title">{title}</h2>
          <button aria-label="Fechar" onClick={close}><X size={26} /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function LabelPanel({ flavor, close }: { flavor: Flavor; close: () => void }) {
  const [zoom, setZoom] = useState(false);
  return (
    <ShinobiDialog title={flavor.name} close={close}>
      <div className="sn-print" data-zoom={zoom}>
        <Image src={flavor.path + "/rotulo.webp"} width={1774} height={887} sizes="(max-width: 760px) 92vw, 760px"
          alt={`Rótulo de ${flavor.name} com ingredientes e tabela nutricional`} />
      </div>
      <button className="sn-zoom" onClick={() => setZoom(!zoom)}>
        {zoom ? "Ajustar à tela" : "Ampliar rótulo"}
      </button>
    </ShinobiDialog>
  );
}
