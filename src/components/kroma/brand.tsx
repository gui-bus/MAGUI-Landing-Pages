import Image from "next/image";
import Link from "next/link";

export function Brand({ dark = false }: { dark?: boolean }) {
  return <Link href="#inicio" className="kr-brand" aria-label="KROMA, início">
    <Image src={dark ? "/images/kroma/kroma-dark.svg" : "/images/kroma/kroma-light.svg"} alt="KROMA" width={376} height={76} />
  </Link>;
}
