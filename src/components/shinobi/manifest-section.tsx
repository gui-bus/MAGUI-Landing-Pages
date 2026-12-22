import Image from "next/image";

export function ShinobiManifestoSection() {
  return (
    <section id="manifesto" className="sn-ink">
      <Image src="/images/shinobi/mascara.webp" width={1536} height={1024}
        sizes="(max-width:740px) 90vw, 880px" alt="Máscara e elmo de samurai em tinta preta com cordões vermelhos" />
      <div>
        <h2>A marca<br />da máscara</h2>
        <p>O samurai é a assinatura da Shinobi. Em cada lata, os detalhes da armadura ganham a cor de uma fruta. Procure o verde da maçã, o roxo do açaí ou o dourado do abacaxi.</p>
      </div>
    </section>
  );
}
