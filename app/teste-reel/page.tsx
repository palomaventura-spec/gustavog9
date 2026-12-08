export default function TesteReel() {
  return (
    <main className="min-h-screen bg-[#050608] px-4 py-16 text-white">
      <div className="mx-auto max-w-md">
        <p className="text-xs font-bold uppercase tracking-widest text-[#C8A95A]">
          G9 / Arquivo audiovisual
        </p>

        <h1 className="my-6 text-3xl font-black uppercase">
          Primeiro Reel
        </h1>

        <div className="overflow-hidden rounded-xl border border-[#C8A95A]/30">
          <iframe
            src="https://www.instagram.com/reel/DHjSGsguoIa/embed/"
            title="Reel do Gustavo G9"
            className="h-[650px] w-full bg-white"
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
          />
        </div>

        <a
          href="https://www.instagram.com/reel/DHjSGsguoIa/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block text-center font-semibold text-[#C8A95A]"
        >
          Abrir vídeo no Instagram
        </a>
      </div>
    </main>
  );
}
