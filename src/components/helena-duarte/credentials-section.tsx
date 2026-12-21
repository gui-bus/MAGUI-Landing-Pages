import s from "./page.module.css";

export function HelenaCredentialsSection() {
  return (
    <dl className={s.credentials}>
      {[
        ["Anos de experiência", "14", "", ""],
        ["Imóveis negociados", "320", "+", ""],
        ["Volume de vendas", "280", "R$ ", " mi"],
      ].map(([title, value, prefix, suffix]) => (
        <div key={title} className={s.metric}>
          <dt>{title}</dt>
          <dd aria-label={prefix + value + suffix}>
            <span aria-hidden="true">{prefix}<b data-helena-count={value}>{value}</b>{suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
