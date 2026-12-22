import Image from "next/image";
import Link from "next/link";

export function FlowLogo({ dark = false }: { dark?: boolean }) {
  return <Link className="fl-logo" href="#inicio" aria-label="FLOW, início">
    <Image src={dark ? "/images/flow/flow-dark.svg" : "/images/flow/flow-light.svg"} alt="FLOW" width={282} height={91} />
  </Link>;
}

export function Tide() {
  return <svg className="fl-tide" viewBox="0 0 2160 80" preserveAspectRatio="none" aria-hidden>
    <path d="M0 40Q180 -20 360 40T720 40T1080 40T1440 40T1800 40T2160 40V82H0Z" />
  </svg>;
}
