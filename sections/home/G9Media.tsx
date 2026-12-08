"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clapperboard, Play, Radio, X } from "lucide-react";
import Container from "@/components/shared/Container";

type MediaItem = {
  id: string;
  title: string;
  context: string;
  kind: "Transmissão" | "Canal de futebol de base";
  url: string;
  vertical: boolean;
};

const media: MediaItem[] = [
  {
    id: "QAun799ebiM",
    title: "G9 — Destaque da transmissão",
    context: "Vídeo produzido pela equipe de transmissão de uma partida, destacando Gustavo Aguiar.",
    kind: "Transmissão",
    url: "https://www.youtube.com/watch?v=QAun799ebiM",
    vertical: false,
  },
  {
    id: "dZjVJFprOXo",
    title: "G9 — Publicação sobre futebol de base",
    context: "Publicação de um criador de conteúdo que aborda jogadores das categorias de base.",
    kind: "Canal de futebol de base",
    url: "https://www.youtube.com/shorts/dZjVJFprOXo",
    vertical: true,
  },
];

export default function G9Media() {
  const [active, setActive] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <section id="g9-na-midia" aria-labelledby="g9-media-title" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#080a0e]">
      <div className="pointer-events-none absolute right-[-8rem] top-8 size-96 rounded-full bg-[#C8A95A]/[0.07] blur-[140px]" />
      <Container className="relative py-20 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 text-[#C8A95A]">
              <Radio size={18} aria-hidden="true" />
              <span className="text-xs font-black uppercase tracking-[0.3em]">Imprensa e publicações externas</span>
            </div>
            <h2 id="g9-media-title" className="text-4xl font-black uppercase leading-[0.96] tracking-[-0.05em] text-white sm:text-6xl">
              G9 <span className="text-[#C8A95A]">na mídia</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              Registros sobre a trajetória de Gustavo Aguiar publicados por transmissões e criadores de conteúdo esportivo.
              Assista sem sair do site.
            </p>
          </div>
          <span className="w-fit border border-[#C8A95A]/30 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C780]">
            {media.length} publicações
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {media.map((item) => (
            <article key={item.id} className="group overflow-hidden rounded-xl border border-white/10 bg-[#10141a] transition duration-300 hover:border-[#C8A95A]/55">
              <button
                type="button"
                onClick={() => setActive(item)}
                aria-label={`Assistir ${item.title} no site`}
                className="relative block aspect-video w-full overflow-hidden bg-[#10141a] text-left"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(https://i.ytimg.com/vi/${item.id}/hqdefault.jpg)` }}
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/25" />
                <span className="absolute left-4 top-4 border border-white/20 bg-black/65 px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-[#E5C780] backdrop-blur-sm sm:left-6 sm:top-6">
                  {item.kind}
                </span>
                <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A95A] bg-[#C8A95A] text-[#050608] shadow-xl transition group-hover:scale-110 sm:size-20">
                  <Play fill="currentColor" size={27} aria-hidden="true" />
                </span>
                <span className="absolute bottom-5 left-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-white sm:bottom-6 sm:left-6">
                  <Clapperboard size={15} className="text-[#C8A95A]" aria-hidden="true" /> Assistir no site
                </span>
              </button>
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-black uppercase leading-snug tracking-[-0.02em] text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.context}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C780] transition hover:text-white">
                  Ver publicação original <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-7 max-w-3xl text-xs leading-6 text-zinc-500">
          Conteúdos de terceiros, preservando suas publicações e autoria. Os nomes dos canais e datas serão incluídos após confirmação.
          A reprodução depende das permissões de incorporação de cada vídeo no YouTube.
        </p>
      </Container>

      {active && (
        <div role="presentation" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}>
          <div role="dialog" aria-modal="true" aria-label={active.title} className={`w-full ${active.vertical ? "max-w-[390px]" : "max-w-5xl"}`}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="truncate text-sm font-bold text-white sm:text-base">{active.title}</h3>
              <button type="button" onClick={() => setActive(null)} aria-label="Fechar vídeo" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#C8A95A] hover:text-[#C8A95A]">
                <X size={21} />
              </button>
            </div>
            <div className={`overflow-hidden rounded-lg border border-white/15 bg-black ${active.vertical ? "mx-auto aspect-[9/16] max-h-[75vh]" : "aspect-video"}`}>
              <iframe
                key={active.id}
                title={active.title}
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="mt-3 text-center">
              <a href={active.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C780]">
                Se o vídeo não carregar, abrir no YouTube <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
