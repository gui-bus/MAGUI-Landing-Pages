import s from "./page.module.css";

export function HelenaCredentialsSection() {
  return (
    <section className={s.credentials} aria-label="Experiência e resultados de Helena Duarte">
      <div className={s.credentialsIntro}>
        <p className={s.eyebrow}>CONFIANÇA CONSTRUÍDA{" "}<br />ENDEREÇO POR ENDEREÇO</p>
        <p>Um olhar próximo.{" "}<br /><em>Uma trajetória consistente.</em></p>
      </div>
      <div className={s.metric} data-helena-reveal><strong aria-label="14 anos"><b data-helena-count="14" aria-hidden="true">14</b><span aria-hidden="true"> anos</span></strong><p>de experiência no{" "}<br />mercado imobiliário</p></div>
      <div className={s.metric} data-helena-reveal><strong aria-label="Mais de 320"><b aria-hidden="true">+</b><b data-helena-count="320" aria-hidden="true">320</b></strong><p>imóveis negociados com{" "}<br />acompanhamento pessoal</p></div>
      <div className={s.metric} data-helena-reveal><strong aria-label="280 milhões de reais"><span aria-hidden="true">R$ </span><b data-helena-count="280" aria-hidden="true">280</b><span aria-hidden="true"> mi</span></strong><p>em negócios que se{" "}<br />tornaram novas histórias</p></div>
    </section>
  );
}
