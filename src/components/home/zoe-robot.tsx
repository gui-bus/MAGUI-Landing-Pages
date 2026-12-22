import { useId } from "react";
import { ZoeFace, type Mood } from "./zoe";

export function ZoeRobot({ mood }: { mood: Mood }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg className="zoe" data-mood={mood} viewBox="0 0 200 150" aria-hidden="true">
      <defs>
        <linearGradient id={id+"-shell"} x2=".2" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".63" stopColor="#f6f5f1" />
          <stop offset=".92" stopColor="#c6d4d6" />
          <stop offset="1" stopColor="#819a9f" />
        </linearGradient>
        <linearGradient id={id+"-screen"} x2=".35" y2="1">
          <stop stopColor="#354449" />
          <stop offset=".46" stopColor="#141e21" />
          <stop offset="1" stopColor="#080f11" />
        </linearGradient>
        <linearGradient id={id+"-blue"} x2="0" y2="1">
          <stop stopColor="#83e7ff" />
          <stop offset=".38" stopColor="#0093c8" />
          <stop offset="1" stopColor="#005475" />
        </linearGradient>
      </defs>
      <g className="zoe-head">
        <path d="M121 35q0-11 12-18" stroke="#c2d2d5" strokeWidth="5" fill="none" />
        <path d="M136 3v26 M125 9.5l22 13 M125 22.5l22-13" stroke="#82e5fa" strokeLinecap="round" strokeWidth="5" />
        <rect x="10" y="64" width="180" height="44" rx="15" fill={paint("blue")} />
        <rect x="20" y="59" width="160" height="53" rx="12" fill="#26383c" />
        <path d="M24 84C24 40 40 29 100 29S176 40 176 84S159 141 100 141S24 128 24 84" fill={paint("shell")} />
        <path d="M36 86C36 54 44 46 100 46S164 54 164 86S154 125 100 125S36 118 36 86" fill={paint("screen")} stroke="#526064" strokeWidth="2" />
        <path d="M46 70Q49 51 89 52" stroke="#ffffff" strokeOpacity=".25" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <ZoeFace mood={mood} />
        <circle cx="100" cy="132" r="3.2" fill="#0093c8" />
      </g>
    </svg>
  );
}
