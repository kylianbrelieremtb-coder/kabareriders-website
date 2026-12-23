import Link from "next/link";
import { parseVideoSource, youtubeEmbedUrl, vimeoEmbedUrl } from "@/lib/video";

/**
 * Section d'ouverture plein ecran avec video de fond en boucle, son coupe.
 * Accepte un fichier .mp4 (ideal pour un fond) ou un lien YouTube/Vimeo.
 * Sans video, un degrade aux couleurs de la marque prend le relais.
 */
export default function Hero({ video }) {
  const parsed = parseVideoSource(video?.src);
  const poster = video?.poster?.trim();

  let background = null;
  if (parsed.type === "file") {
    background = (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster={poster || undefined}
      >
        <source src={parsed.src} />
      </video>
    );
  } else if (parsed.type === "youtube" || parsed.type === "vimeo") {
    const embed =
      parsed.type === "youtube"
        ? youtubeEmbedUrl(parsed.id, { background: true })
        : vimeoEmbedUrl(parsed.id, { background: true });
    background = (
      <iframe
        className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
        src={embed}
        title="Vidéo de fond Kabare Riders"
        allow="autoplay; encrypted-media"
        tabIndex={-1}
      />
    );
  } else {
    background = <div className="absolute inset-0 bg-gradient-to-br from-marron via-ocre to-vert" />;
  }

  return (
    <section className="relative flex h-[92vh] min-h-[560px] w-full items-end overflow-hidden">
      {background}

      {/* Voile dégradé pour la lisibilité (plus sombre en bas) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/25 to-black/80" />

      {/* Contenu aligné en bas à gauche */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 text-beige md:px-8 md:pb-20">
        <p className="font-body text-sm font-semibold uppercase tracking-[0.22em] text-ocreclair drop-shadow">
          Kabare
        </p>
        <h1 className="mt-3 max-w-3xl font-title text-5xl leading-[0.95] drop-shadow-lg sm:text-6xl md:text-7xl">
          On construit et on fait vivre le VTT
        </h1>
        <p className="mt-5 max-w-xl text-lg text-beige/90 drop-shadow">
          Conception et construction de pistes VTT et bike parks, événements,
          shows et initiations.
        </p>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-ocre px-8 py-3 font-title text-xl text-beige shadow-lg transition-transform hover:scale-105"
          >
            Parler de votre projet
          </Link>
        </div>
      </div>
    </section>
  );
}
