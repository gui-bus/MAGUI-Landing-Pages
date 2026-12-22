import { BowlFood, FirstAidKit, Heartbeat, Microscope, Plus, Stethoscope } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { Specimen } from "./specimen";
import { powervetImages } from "./data";
import { FieldLabel, ScheduleLink } from "./ui";

const services = [
  [Stethoscope, "Consultas e prevenção", "Conversamos sobre a rotina, examinamos o animal e combinamos com você a frequência dos retornos."],
  [BowlFood, "Nutrição e ambiente", "Avaliamos a alimentação e o espaço onde o animal vive para orientar mudanças que façam sentido no dia a dia."],
  [Microscope, "Exames e diagnóstico", "Quando a avaliação pede exames complementares, a equipe organiza a coleta e trabalha com laboratórios parceiros."],
  [Heartbeat, "Cirurgias e recuperação", "Do planejamento da cirurgia ao retorno para casa, a equipe acompanha cada etapa e explica os cuidados ao tutor."],
  [FirstAidKit, "Internação e urgências", "Temos espaços de observação e internação adaptados às espécies. A disponibilidade de plantão deve ser confirmada com a equipe."],
] as const;

export function PowervetServices() {
  return (
    <section className="pvt-services pvt-block" id="servicos">
      <div>
        <FieldLabel>Serviços veterinários</FieldLabel>
        <h2>Da primeira visita<br />ao <em>acompanhamento.</em></h2>
        <div className="pvt-folds">
          {services.map(([Icon, title, description]) => (
            <details key={title} name="pvt-services">
              <summary><Icon size={25} />{title}<Plus size={21} /></summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="pvt-arch">
      <figure data-pvt-reveal>
        <Image src={powervetImages.consultation} width={1448} height={1086} sizes="(max-width:760px) 95vw, 48vw"
          alt="Veterinária acolhendo um coelho durante a consulta" />
      </figure>
      <Image className="pvt-ferns" src="/images/powervet/folhas.webp" width={1254} height={1254} sizes="32vw" alt="" />
      <Specimen index={5} />
      </div>
    </section>
  );
}

export function PowervetTeam() {
  return (
    <section id="equipe" className="pvt-team pvt-block">
      <figure data-pvt-reveal>
        <Image src={powervetImages.team} width={1672} height={941} sizes="(max-width:760px) 95vw, 54vw"
          alt="Equipe da POWERVET reunida na recepção da clínica" />
      </figure>
      <div>
        <FieldLabel>Equipe POWERVET</FieldLabel>
        <h2>Um olhar atento<br />ao que <em>você percebe.</em></h2>
        <p>Você conhece o jeito do seu animal. Uma mudança no canto, no apetite ou no horário de dormir pode ser o ponto de partida da conversa.</p>
        <p>Na POWERVET, recepção, enfermagem e médicos-veterinários trabalham juntos para acompanhar esse histórico e explicar os próximos passos.</p>
        <ScheduleLink>Marcar uma visita</ScheduleLink>
      </div>
    </section>
  );
}
