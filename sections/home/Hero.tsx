import { ArrowDown, ArrowUpRight, Download, Play, ScanSearch } from "lucide-react";

import Container from "@/components/shared/Container";

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-label="Apresentação do atleta Gustavo G9"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#050608] pt-20 text-white"
    >
      {/* Luz de fundo, textura e monograma */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:86px_86px]" />
        <div className="absolute -right-40 top-12 h-[42rem] w-[42rem] rounded-full bg-[#C8A95A]/[0.08] blur-[140px]" />
        <div className="absolute -bottom-56 -left-32 h-[34rem] w-[34rem] rounded-full bg-white/[0.03] blur-[130px]" />
        <span aria-hidden="true" className="absolute -right-12 top-1/4 select-none text-[19rem] font-black leading-none tracking-[-0.12em] text-white/[0.025] md:text-[30rem] xl:text-[42rem]">
          G9
        </span>
      </div>

      <Container className="relative z-10">
        <div className="grid min-h-[calc(100svh-5rem)] items-center gap-8 pb-12 pt-5 md:gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-6 lg:pb-20 lg:pt-14">
          {/* No mobile, o v\u00eddeo entra primeiro: jogador vis\u00edvel sem esconder as informa\u00e7\u00f5es. */}
          <div className="relative order-1 mx-auto w-full max-w-xl lg:order-2 lg:max-w-none">
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[#C8A95A]/15 sm:-inset-4" />
            <div className="relative h-[290px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#101419] shadow-[0_32px_100px_rgba(0,0,0,0.55)] sm:h-[390px] lg:h-[min(69vh,690px)] lg:min-h-[500px] lg:rounded-[2rem]">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/g9-hero-poster.jpg"
                aria-label="Gustavo G9 em ação no futsal"
                className="absolute inset-0 h-full w-full object-cover object-[center_43%] lg:object-center"
              >
                <source src="/videos/g9-hero-loop.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608]/85 via-transparent to-[#050608]/15" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050608]/15 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white backdrop-blur-md sm:left-7 sm:top-7">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D6B669]" />
                G9 / EM A&Ccedil;&Atilde;O
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.27em] text-[#E0C480]">SCOUT SHOWCASE</p>
                  <p className="mt-1 text-sm font-bold text-white sm:text-base">Futebol &amp; Futsal</p>
                </div>
                <a href="#scout-room" className="inline-flex min-h-10 items-center gap-1 rounded-full border border-white/30 bg-black/40 px-3 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md transition hover:border-[#C8A95A] hover:text-[#E0C480]">
                  Ver lances <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-600 lg:text-right">
              Imagens reais de partidas
            </p>
          </div>

          <div className="relative order-2 pb-4 lg:order-1 lg:pr-3">
            <div className="mb-7 flex items-center gap-3 sm:mb-9">
              <span className="h-px w-10 shrink-0 bg-[#C8A95A]" />
              <p className="text-[10px] font-black uppercase tracking-[0.27em] text-[#D7B66D] sm:text-xs sm:tracking-[0.37em]">
                PLAYER SHOWCASE / 2026
              </p>
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.32em] text-zinc-400">Conhe&ccedil;a o G9</p>
            <h1 className="text-[clamp(3.5rem,12vw,5.8rem)] font-black uppercase leading-[0.86] tracking-[-0.08em] sm:text-[6rem] lg:text-[clamp(4.4rem,6.5vw,7.5rem)]">
              Gustavo
              <span className="mt-2 block text-[#C8A95A]">Aguiar<span className="text-white">.</span></span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              Atacante no futebol. Piv&ocirc; no futsal. Uma trajet&oacute;ria em constru&ccedil;&atilde;o, registrada em jogos reais.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                "Nascido em 2018",
                "Destro",
                "Brasil / Portugal",
              ].map((detail) => (
                <span key={detail} className="rounded-full border border-white/15 bg-white/[0.035] px-3.5 py-2 text-xs font-semibold text-zinc-200">
                  {detail}
                </span>
              ))}
            </div>

            <div className="mt-9 border-l-2 border-[#C8A95A] pl-4 sm:pl-5">
              <p className="max-w-lg text-base font-medium leading-7 text-white sm:text-lg">
                O jogo conta a hist&oacute;ria. Os lances mostram a evolu&ccedil;&atilde;o.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#highlights"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#C8A95A] px-6 py-3.5 text-xs font-black uppercase tracking-[0.1em] text-[#050608] transition duration-300 hover:-translate-y-1 hover:bg-[#E2C779] sm:px-7"
              >
                <Play size={17} fill="currentColor" aria-hidden="true" />
                Ver Highlights
              </a>
              <a
                href="#scout-room"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#C8A95A]/60 bg-black/20 px-6 py-3.5 text-xs font-black uppercase tracking-[0.1em] text-[#E8D5A4] transition duration-300 hover:-translate-y-1 hover:bg-[#C8A95A]/10 sm:px-7"
              >
                <ScanSearch size={17} aria-hidden="true" />
                Scout Room
              </a>
              <a
                href="/gustavo-aguiar-player-cv.pdf"
                download
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-xs font-black uppercase tracking-[0.1em] text-zinc-200 transition hover:border-white/50 hover:text-white sm:px-7"
              >
                <Download size={17} aria-hidden="true" />
                Player CV
              </a>
            </div>
            <a href="#contato" className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-zinc-400 underline-offset-4 transition hover:text-[#C8A95A] hover:underline">
              Contato para clubes e oportunidades <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <a href="#scout-room" className="mb-7 flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600 transition hover:text-[#C8A95A]">
          Explore o atleta <ArrowDown size={16} aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}
