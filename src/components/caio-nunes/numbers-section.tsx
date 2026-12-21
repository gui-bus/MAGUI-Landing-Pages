import s from "./page.module.css";

export function CaioNumbersSection() {
  return <dl className={s.numbers} aria-label="Experiência do Caio">
    {[[8,"anos de experiência"],[240,"imóveis vendidos"],[200,"famílias atendidas"]].map(([value,label]) => (
      <div key={value}>
        <dt>{label}</dt>
        <dd>
          {value !== 8 && "+"}
          <span className={s.counter}>
            <span>{value}</span>
            <span aria-hidden="true" data-count={value}>{value}</span>
          </span>
        </dd>
      </div>
    ))}
  </dl>;
}
