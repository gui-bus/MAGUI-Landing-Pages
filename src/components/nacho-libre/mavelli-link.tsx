import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { assets } from "./data";

export function MavelliLink() {
  return (
    <Link className="nl-mavelli" href="https://mavelli.com.br/" target="_blank" rel="noopener noreferrer">
      <Image src={assets + "mavelli-icon.svg"} width={647} height={423} alt="Mavelli" />
      Fazer pedido
      <ArrowUpRight weight="bold" />
    </Link>
  );
}
