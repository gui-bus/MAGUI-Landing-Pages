import { ArrowUpRight, Leaf } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";

export function FieldLabel({ children }: { children: ReactNode }) {
  return <div className="pvt-label"><Leaf size={18} weight="fill" />{children}</div>;
}

export function ScheduleLink({ children = "Agendar consulta", onClick }: {
  children?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href="#agendar" onClick={onClick} className="pvt-action">
      {children}<ArrowUpRight size={19} weight="bold" />
    </Link>
  );
}
