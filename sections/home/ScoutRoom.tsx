"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Film, Play, ScanSearch, SlidersHorizontal, X } from "lucide-react";

import Container from "@/components/shared/Container";
import { availableKeyMatches, featuredVideo } from "@/data/videos";

type Filter = "Todos" | "Futsal" | "Campo";
const filters: Filter[] = ["Todos", "Futsal", "Campo"];

function modality(competition?: string): Exclude<Filter, "Todos"> {
  return (competition ?? "").toLocaleLowerCase("pt-BR").includes("futsal")
    ? "Futsal"
    : "Campo";
}

export default function ScoutRoom() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [activeVideo, setActiveVideo] = useState<{ youtubeId: string; title: string } | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [activeVideo]);
  const matches = useMemo(
    () => availableKeyMatches.filter((match) => filter === "Todos" || modality(match.competition) === filter),
    [filter],
  );

  return (
    <section id="scout-room" aria-labelledby="scout-title" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#07090c]">
      <div className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-[#C8A95A]/10 blur-[130px]" />
      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 text-[#C8A95A]">
              <ScanSearch size={19} aria-hidden="true" />
              <span className="text-xs font-black uppercase tracking-[0.32em]">G9 / Scout Room</span>
            </div>
            <h2 id="scout-title" className="max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.055em] text-white sm:text-6xl">
              Veja a jogada.<span className="block text-[#C8A95A]">Observe o atleta.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              Vídeos reais para acompanhar Gustavo Aguiar em diferentes situações de jogo.
              Explore as partidas disponíveis de futsal e futebol de campo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveVideo({ youtubeId: featuredVideo.youtubeId, title: featuredVideo.title })}
            className="inline-flex w-fit items-center gap-2 border border-[#C8A95A]/60 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#E6CF94] transition hover:bg-[#C8A95A]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A95A]"
          >
            <Film size={16} aria-hidden="true" /> Assistir melhores momentos <Play size={16} aria-hidden="true" />
          </button>
        </div>

        <article className="mb-10 overflow-hidden rounded-xl border border-[#C8A95A]/40 bg-[#10141a] lg:grid lg:grid-cols-[1.15fr_0.85fr]">
          <button
            type="button"
            onClick={() => setActiveVideo({ youtubeId: "QAun799ebiM", title: "G9 — Destaque da transmissão" })}
            aria-label="Assistir destaque do Gustavo na transmissão dentro do site"
            className="group relative block aspect-video w-full overflow-hidden bg-[#171b22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A95A]"
          >
            <span
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: 'url("https://i.ytimg.com/vi/QAun799ebiM/hqdefault.jpg")' }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/20" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-16 items-center justify-center rounded-full border border-[#E6CF94]/70 bg-black/70 text-[#E6CF94] transition-transform group-hover:scale-110">
                <Play size={24} fill="currentColor" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute bottom-4 left-4 text-xs font-black uppercase tracking-widest text-white">Assistir aqui</span>
          </button>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C8A95A]">Destaque da transmissão</p>
            <h3 className="mt-4 text-2xl font-black uppercase leading-tight text-white sm:text-3xl">Gustavo G9 em destaque na partida</h3>
            <p className="mt-4 text-sm leading-7 text-zinc-400">Vídeo produzido pela transmissão da partida com destaque para Gustavo. Registro audiovisual externo, apresentado sem avaliação técnica atribuída.</p>
            <button
              type="button"
              onClick={() => setActiveVideo({ youtubeId: "QAun799ebiM", title: "G9 — Destaque da transmissão" })}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#C8A95A]/60 px-5 py-3 text-xs font-black uppercase tracking-wider text-[#E6CF94] transition hover:bg-[#C8A95A]/10"
            >
              <Play size={15} fill="currentColor" aria-hidden="true" /> Reproduzir no site
            </button>
          </div>
        </article>

        <div className="mb-7 flex flex-wrap items-center gap-2" aria-label="Filtrar vídeos por modalidade">
          <SlidersHorizontal size={17} className="mr-2 text-[#C8A95A]" aria-hidden="true" />
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A95A] ${
                filter === item
                  ? "border-[#C8A95A] bg-[#C8A95A] text-[#050608]"
                  : "border-white/15 text-zinc-300 hover:border-[#C8A95A]/50 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
          <span role="status" aria-live="polite" className="ml-auto text-xs font-medium text-zinc-500">
            {matches.length} {matches.length === 1 ? "vídeo" : "vídeos"}
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {matches.map((match) => (
            <article
              key={match.id}
              className="group flex h-full flex-col overflow-hidden border border-white/10 bg-[#0d1117] transition duration-300 hover:-translate-y-1 hover:border-[#C8A95A]/60 hover:shadow-[0_24px_65px_-38px_rgba(200,169,90,.5)]"
            >
              <button
                type="button"
                onClick={() => setActiveVideo({ youtubeId: match.youtubeId, title: `${match.title} — ${match.subtitle}` })}
                aria-label={`Assistir ${match.title}: ${match.subtitle} aqui no site`}
                className="relative block aspect-video w-full overflow-hidden bg-[#15191d] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A95A]"
              >
                <Image
                  src={match.thumbnail}
                  alt={`Capa do vídeo: ${match.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-110 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute left-3 top-3 border border-white/20 bg-black/65 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                  {modality(match.competition)}
                </span>
                <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <span className="flex size-14 items-center justify-center rounded-full border border-[#E6CF94]/80 bg-black/60 text-[#E6CF94] transition duration-300 group-hover:scale-110 group-hover:bg-[#C8A95A] group-hover:text-black motion-reduce:transition-none">
                    <Play fill="currentColor" size={21} />
                  </span>
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Assistir <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#C8A95A]">
                  <span>{match.club ?? "G9"}</span>
                  {match.season && <><span className="text-zinc-600" aria-hidden="true">•</span><span>{match.season}</span></>}
                </div>
                <h3 className="text-lg font-black uppercase leading-tight text-white">{match.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{match.subtitle}</p>

                <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-white/10 pt-4 text-xs">
                  <div className="col-span-2">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Competição</dt>
                    <dd className="mt-1 text-zinc-200">{match.competition ?? "Não informada"}</dd>
                  </div>
                  {match.category && (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Categoria</dt>
                      <dd className="mt-1 text-zinc-200">{match.category}</dd>
                    </div>
                  )}
                  {typeof match.goals === "number" && (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Gols informados</dt>
                      <dd className="mt-1 text-zinc-200">{match.goals}</dd>
                    </div>
                  )}
                </dl>
                <button
                  type="button"
                  onClick={() => setActiveVideo({ youtubeId: match.youtubeId, title: `${match.title} — ${match.subtitle}` })}
                  className="mt-5 inline-flex w-fit items-center gap-2 self-start border-b border-[#C8A95A]/60 pb-1 text-xs font-bold uppercase tracking-wider text-[#E6CF94] transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A95A]"
                >
                  Assistir aqui <Play size={14} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {matches.length === 0 && (
          <p className="py-10 text-center text-zinc-400">Ainda não há vídeos disponíveis para este filtro.</p>
        )}
        <p className="mt-8 max-w-3xl text-xs leading-6 text-zinc-500">
          Os vídeos documentam jogadas e partidas. Os dados de cada ficha correspondem aos registros cadastrados e não constituem avaliação técnica oficial.
          Os fundamentos serão classificados depois da revisão individual dos lances.
        </p>

        {activeVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Reprodução de vídeo: ${activeVideo.title}`}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-8"
          >
            <button
              type="button"
              aria-label="Fechar vídeo"
              onClick={() => setActiveVideo(null)}
              className="absolute inset-0 h-full w-full cursor-default bg-black/90 backdrop-blur-md"
            />
            <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-xl border border-[#C8A95A]/35 bg-[#0c0e13] shadow-[0_25px_90px_rgba(0,0,0,.7)]">
              <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
                <h3 className="min-w-0 truncate text-sm font-bold text-white sm:text-base">{activeVideo.title}</h3>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Fechar vídeo"
                  autoFocus
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#C8A95A] hover:text-[#C8A95A]"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
                <p className="text-xs text-zinc-400">O vídeo é reproduzido dentro do site G9.</p>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E6CF94] hover:text-white"
                >
                  Abrir original, se necessário <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
