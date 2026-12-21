import { BeforeAfterSlider } from "./before-after-slider";

export function StepTransformationSection() {
  return <section className="st-result st-pad" id="resultado">
    <h2>Antes e depois</h2>
    <p>Arraste a linha para comparar.</p>
    <BeforeAfterSlider />
    <small>Simulação de limpeza. O resultado depende do material e do estado do par.</small>
  </section>;
}
