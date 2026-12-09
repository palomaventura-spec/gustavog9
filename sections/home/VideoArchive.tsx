"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarRange, Play, X, Film } from "lucide-react";
import Container from "@/components/shared/Container";

type ArchiveVideo = {
  id: string;
  title: string;
  year: "2025" | "2026";
  category: string;
  club: string;
  competition: string;
  youtubeId: string;
  detail?: string;
  notes?: string;
};

const archive: ArchiveVideo[] = [
  {
    id: "G9-2025-001",
    title: "Sub-7 — 11 gols em 6 jogos",
    year: "2025", category: "Sub-7", club: "Arouca",
    competition: "Compilado — 1º semestre",
    youtubeId: "c9l12EHs574", detail: "11 gols • 6 jogos",
  },
  {
    id: "G9-2025-002",
    title: "Retrospectiva do primeiro semestre",
    year: "2025", category: "Sub-7", club: "Arouca",
    competition: "Retrospectiva — 1º semestre",
    youtubeId: "iCmHpFGE6MY",
    notes: "Compilado: não acrescentar seus gols novamente aos totais.",
  },
  {
    id: "G9-2025-003",
    title: "Estreia na Federação — Hat-trick",
    year: "2025", category: "Sub-7", club: "Arouca",
    competition: "Federação",
    youtubeId: "CosuRyE4MTg", detail: "3 gols",
    notes: "Pode mostrar a mesma partida do registro 004; confirmar antes de somar estatísticas.",
  },
  {
    id: "G9-2025-004",
    title: "Arouca x Canto do Rio — Estreia na Federação",
    year: "2025", category: "Sub-7", club: "Arouca",
    competition: "Federação",
    youtubeId: "72YqsT-dTjM", detail: "Hat-trick • 3 gols",
    notes: "Pode mostrar a mesma partida do registro 003; confirmar antes de somar estatísticas.",
  },
  {
    id: "G9-2025-005",
    title: "Arouca x Vasco — Gol na Federação",
    year: "2025", category: "Sub-7", club: "Arouca",
    competition: "Federação",
    youtubeId: "1wJEe0zzzJM", detail: "1 gol",
  },
  {
    id: "G9-2026-001",
    title: "Arouca x Brás de Pina",
    year: "2026", category: "Sub-8", club: "Arouca",
    competition: "Toca e Sai — 1º semestre",
    youtubeId: "6TDSF3f5yKc",
  },
  {
    id: "G9-2026-002",
    title: "Arouca x Ferroviários",
    year: "2026", category: "Sub-8", club: "Arouca",
    competition: "Toca e Sai — 1º semestre",
    youtubeId: "KaN_XgNYbSY",
  },
  {
    id: "G9-2026-003",
    title: "Arouca x Heliópolis",
    year: "2026", category: "Sub-8", club: "Arouca",
    competition: "Toca e Sai — 1º semestre",
    youtubeId: "_wAHVv1lCT4",
  },
  {
    id: "G9-2026-004",
    title: "Arouca x Botafogo — Gol na Federação",
    year: "2026", category: "Sub-8", club: "Arouca",
    competition: "Federação",
    youtubeId: "0oFSdFLQMOI", detail: "1 gol",
  },
];

export default function VideoArchive() {
  const [year, setYear] = useState<"Todos" | "2025" | "2026">("Todos");
  const [active, setActive] = useState<ArchiveVideo | null>(null);
  const filtered = useMemo(() => archive.filter(v => year === "Todos" || v.year === year), [year]);
  useEffect(() => {
    if (!active) return;
    const close = (ev: KeyboardEvent) => { if (ev.key === "Escape") setActive(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [active]);

  return (
    <section id="arquivo-videos" aria-labelledby="archive-title" className="scroll-mt-20 border-t border-white/10 bg-[#080a0e]">
      <Container className="py-20 sm:py-24">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.28em] text-[#C8A95A]">
              <CalendarRange size={18} /> Arquivo de jogos • G9
            </p>
            <h2 id="archive-title" className="mt-4 text-4xl font-black uppercase tracking-[-0.045em] text-white sm:text-6xl">
              Trajetória <span className="text-[#C8A95A]">em vídeo</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              Registros de 2025 (Sub-7) e 2026 (Sub-8), separados por temporada. Os vídeos abrem aqui mesmo.
            </p>
          </div>
          <div className="flex gap-2" role="group" aria-label="Filtrar temporada">
            {(["Todos","2025","2026"] as const).map(item => (
              <button key={item} type="button" onClick={() => setYear(item)} aria-pressed={year === item}
                className={`rounded-full border px-5 py-2.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A95A] ${year===item ? "border-[#C8A95A] bg-[#C8A95A] text-black" : "border-white/20 text-zinc-300 hover:border-[#C8A95A]"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-6 text-xs text-zinc-500" role="status">{filtered.length} vídeos nesta seleção</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(video => (
            <article key={video.id} className="overflow-hidden rounded-xl border border-white/10 bg-[#101318] transition hover:border-[#C8A95A]/60">
              <button type="button" onClick={() => setActive(video)}
                aria-label={`Assistir ${video.title}`}
                className="group relative block aspect-video w-full overflow-hidden bg-[#15191d] text-left focus-visible:outline-2 focus-visible:outline-[#C8A95A]">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{backgroundImage:`url(https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg)`}} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 bg-black/80 px-2.5 py-1 text-xs font-bold text-[#E5C780]">{video.year} • {video.category}</span>
                <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A95A] bg-black/70 text-[#C8A95A] transition group-hover:bg-[#C8A95A] group-hover:text-black">
                  <Play size={22} fill="currentColor" />
                </span>
              </button>
              <div className="p-5">
                <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C8A95A]">
                  <span>{video.club} • {video.year}</span><span>{video.id}</span>
                </div>
                <h3 className="text-lg font-black uppercase leading-snug text-white">{video.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{video.competition}</p>
                {video.detail && <p className="mt-3 text-xs font-bold text-[#E5C780]">{video.detail}</p>}
                {video.notes && <p className="mt-3 text-xs leading-5 text-zinc-500">{video.notes}</p>}
                <button type="button" onClick={() => setActive(video)} className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#E5C780] hover:text-white">
                  <Film size={16} /> Assistir no site
                </button>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-zinc-500">
          Compilados podem repetir gols de jogos individuais. O arquivo audiovisual não altera automaticamente os totais de jogos ou gols.
          Datas exatas não confirmadas foram omitidas.
        </p>
      </Container>
      {active && (
        <div role="presentation" className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-3 sm:p-7"
          onMouseDown={event => {if(event.target === event.currentTarget) setActive(null);}}>
          <div role="dialog" aria-modal="true" aria-label={active.title} className="w-full max-w-5xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="truncate text-sm font-bold text-white">{active.title}</h3>
              <button type="button" onClick={() => setActive(null)} autoFocus aria-label="Fechar vídeo"
                className="flex size-10 items-center justify-center rounded-full border border-white/30 text-white"><X size={20}/></button>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg bg-black">
              <iframe title={active.title} className="h-full w-full" allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`}/>
            </div>
            <a className="mt-3 inline-block text-xs font-bold text-[#E5C780]" href={`https://youtu.be/${active.youtubeId}`} target="_blank" rel="noopener noreferrer">
              Abrir vídeo original no YouTube
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
