export function StepProcessSection() {
  return <ol className="st-width st-process" id="processo">
    {[
      ["Mande as fotos", "Mostre as laterais, a sola e os detalhes que mais incomodam. Conte o que aconteceu com o tênis."],
      ["Aprove o orçamento", "A equipe indica o tratamento, informa o valor e combina o prazo e a entrega do par ao estúdio."],
      ["Calce de novo", "Depois da limpeza, da secagem e da revisão, avisamos quando seu tênis está pronto para voltar à rua."],
    ].map(([name, copy], i) => <li key={name}><span>0{i+1}</span><h3>{name}</h3><p>{copy}</p></li>)}
  </ol>;
}
