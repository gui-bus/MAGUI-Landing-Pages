export type Mood = "hello" | "curious" | "thinking" | "happy" | "celebrate";

export function ZoeFace({ mood }: { mood: Mood }) {
  const thinking = mood === "thinking";
  return (
    <g key={mood} className="zoe-face" fill="none" stroke="#91eaff" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="12" className={mood === "hello" || mood === "curious" ? "zoe-eyes" : undefined}>
        {mood === "hello" && <path d="M70 74v15 M130 74v15" />}
        {mood === "curious" && <path d="M70 72v17 M130 80v9" />}
        {thinking && <path d="M62 85h15 M123 85h15" strokeWidth="8" />}
        {mood === "happy" && <path d="M70 74v15 M120 85q10-15 20 0" strokeWidth="10" />}
        {mood === "celebrate" && <path d="M59 84q11-21 22 0 M119 84q11-21 22 0" strokeWidth="9" />}
      </g>
      {thinking ? (
        <g fill="#f6f5f1" stroke="none">
          {[90,100,110].map(x => <circle key={x} cx={x} cy="102" r="3" />)}
        </g>
      ) : mood === "celebrate" ? (
        <path d="M87 97h26q-13 26-26 0" fill="#91eaff" strokeWidth="3" />
      ) : (
        <path d={mood === "curious" ? "M96 101q4-4 8 0" : "M89 97q11 14 22 0"} strokeWidth="5" />
      )}
    </g>
  );
}
