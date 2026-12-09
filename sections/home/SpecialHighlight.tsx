import Container from "@/components/shared/Container";

export default function SpecialHighlight() {
  return (
    <section id="video-especial" className="scroll-mt-20 border-t border-white/10 bg-[#050608]">
      <Container className="py-16 sm:py-20">
        <div className="mb-7">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#C8A95A]">G9 • Botafogo • Futebol de campo</p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em] text-white sm:text-5xl">
            Melhores <span className="text-[#C8A95A]">momentos no campo</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
            Uma seleção de jogos de futebol de campo disputados por Gustavo Aguiar pelo Botafogo na temporada 2026.
          </p>
        </div>
        <div className="overflow-hidden rounded-xl border border-[#C8A95A]/35 bg-[#0b0d10]">
          <video controls playsInline preload="metadata" poster="/images/videos/g9-destaque-art.png"
            className="aspect-video w-full bg-black object-contain"
            aria-label="Melhores momentos de Gustavo Aguiar — Futebol de Campo pelo Botafogo em 2026">
            <source src="/videos/g9-destaque-web.mp4" type="video/mp4"/>
            Seu navegador não suporta reprodução de vídeo.
          </video>
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <p className="text-sm font-bold text-white">GUSTAVO AGUIAR <span className="text-[#C8A95A]">• G9</span></p>
            <p className="text-xs uppercase tracking-wider text-zinc-400">Jogos de campo • Botafogo • 2026</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
