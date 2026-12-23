import Link from "next/link";
import Hero from "@/components/Hero";
import GameBanner from "@/components/GameBanner";
import ShopBanner from "@/components/ShopBanner";
import { getContent } from "@/lib/content";
import { parseVideoSource, youtubeEmbedUrl, vimeoEmbedUrl } from "@/lib/video";

// Rendu a la demande : les changements faits dans /admin s'affichent sans rebuild.
export const dynamic = "force-dynamic";

const EXPERTISES = [
  {
    href: "/services#pistes",
    videoKey: "service-pistes",
    kicker: "Expertise",
    titre: "Création de pistes",
    texte:
      "Pumptrack, dual, descente, enduro, jump line, bike park complet. Tous types de tracés, adaptés au terrain.",
  },
  {
    href: "/evenements",
    videoKey: "service-evenements",
    kicker: "Expertise",
    titre: "Événements",
    texte:
      "Courses, compétitions et animations VTT, conçues et gérées de A à Z.",
  },
  {
    href: "/services#shows",
    videoKey: "service-shows",
    kicker: "Expertise",
    titre: "Shows & initiations",
    texte:
      "Démonstrations freestyle, airbag, ateliers et stages, en toute sécurité.",
  },
];

const REALISATIONS = [
  {
    href: "/realisations#loudenvielle",
    img: "/images/realisations/loudenvielle.jpg",
    titre: "Loudenvielle",
    soustitre: "Piste de coupe du monde",
    texte:
      "La piste la plus roulée du bike park, plébiscitée par les riders même après la fermeture.",
  },
  {
    href: "/realisations#apt",
    img: "/images/realisations/apt.jpg",
    titre: "Plan d'eau à Apt",
    soustitre: "Dual slalom urbain",
    texte:
      "Une piste construite de zéro sur terrain plat, accessible dès 7 ans, avec un module final pour les riders confirmés.",
  },
  {
    href: "/realisations#bonnieux1",
    img: "/images/realisations/bonnieux1.jpg",
    titre: "Bonnieux",
    soustitre: "Piste enduro en forêt",
    texte:
      "Notre première piste, un tracé naturel en forêt qui donne envie de rouler toute la journée.",
  },
  {
    href: "/realisations#bonnieux2",
    img: "/images/realisations/bonnieux2.jpg",
    titre: "Bonnieux",
    soustitre: "Piste dual",
    texte:
      "Une piste complète pour progresser en VTT : virages, sauts et sections naturelles, pour tous les niveaux.",
  },
];

/** Fond vidéo (fichier Cloudinary) ou dégradé de repli pour les cartes. */
function VideoBg({ video }) {
  const p = parseVideoSource(video?.src);
  if (p.type === "file") {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        autoPlay
        loop
        muted
        playsInline
        poster={video?.poster?.trim() || undefined}
      >
        <source src={p.src} />
      </video>
    );
  }
  if (p.type === "youtube" || p.type === "vimeo") {
    return (
      <iframe
        className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
        src={
          p.type === "youtube"
            ? youtubeEmbedUrl(p.id, { background: true })
            : vimeoEmbedUrl(p.id, { background: true })
        }
        title="Vidéo Kabare Riders"
        allow="autoplay; encrypted-media"
        tabIndex={-1}
      />
    );
  }
  return <div className="absolute inset-0 bg-gradient-to-br from-marron to-ocre" />;
}

export default async function HomePage() {
  const { videos } = await getContent();
  const equipeParsed = parseVideoSource(videos.equipe?.src);
  const equipePoster = videos.equipe?.poster?.trim();

  return (
    <>
      <Hero video={videos.hero} />

      {/* ---------- Bandeau jeu « Roule la piste » ---------- */}
      <GameBanner />

      {/* ---------- Expertises (cartes vidéo) ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-10">
          <p className="font-body text-sm font-semibold uppercase tracking-[0.22em] text-ocre">
            Ce qu'on fait
          </p>
          <h2 className="mt-2 font-title text-4xl text-marron md:text-5xl">
            Nos expertises
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {EXPERTISES.map((e) => (
            <Link
              key={e.titre}
              href={e.href}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl shadow-lg ring-1 ring-marron/10 transition-transform duration-500 hover:-translate-y-1"
            >
              <VideoBg video={videos[e.videoKey]} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/85 transition-colors duration-500 group-hover:from-marron/30 group-hover:to-marron2/90" />
              <div className="relative z-10 p-7 text-beige">
                <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-ocreclair">
                  {e.kicker}
                </span>
                <h3 className="mt-2 font-title text-3xl">{e.titre}</h3>
                <p className="mt-3 max-h-0 overflow-hidden text-sm text-beige/90 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                  {e.texte}
                </p>
                <span className="mt-4 inline-block font-title text-vert opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  En savoir plus &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Communication : une force incluse, pas un service à part */}
        <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl bg-marron p-7 text-beige md:flex-row md:items-center md:gap-8 md:p-9">
          <div className="flex-1">
            <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-ocreclair">
              Notre différence
            </span>
            <h3 className="mt-2 font-title text-2xl md:text-3xl">
              La communication incluse dans chaque projet
            </h3>
            <p className="mt-3 max-w-2xl text-sm text-beige/90">
              On documente et on valorise chaque projet (photo, vidéo, réseaux)
              pour donner une visibilité immédiate à nos partenaires. En images
              avec 1910 Frame.
            </p>
          </div>
          <a
            href="https://frames1910.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full border-2 border-beige/70 px-6 py-2.5 font-title text-lg text-beige transition-colors hover:bg-beige hover:text-marron"
          >
            Découvrir 1910 Frame &rarr;
          </a>
        </div>
      </section>

      {/* ---------- Apercu realisations ---------- */}
      <section className="bg-beige2/60 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-10">
            <p className="font-body text-sm font-semibold uppercase tracking-[0.22em] text-ocre">
              Sur le terrain
            </p>
            <h2 className="mt-2 font-title text-4xl text-marron md:text-5xl">
              Nos réalisations
            </h2>
            <p className="mt-3 max-w-2xl text-marron/80">
              Un aperçu des pistes que nous avons conçues, construites et fait vivre.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REALISATIONS.map((r) => (
              <Link
                key={r.soustitre}
                href={r.href}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl shadow-md transition-transform hover:-translate-y-1"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={r.img}
                  alt={`${r.titre} — ${r.soustitre}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/85" />
                <div className="relative z-10 p-5 text-beige">
                  <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-ocreclair">
                    {r.titre}
                  </span>
                  <h3 className="mt-1 font-title text-2xl">{r.soustitre}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-xs text-beige/90 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    {r.texte}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/realisations"
              className="inline-block rounded-full bg-ocre px-8 py-3 font-title text-xl text-beige shadow-lg transition-transform hover:scale-105"
            >
              Voir toutes nos réalisations
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Subventions / financement ---------- */}
      <section className="bg-vert/20 py-14">
        <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
          <span className="inline-block rounded-full bg-vert px-4 py-1 text-sm font-semibold uppercase tracking-wide text-marron">
            Financement
          </span>
          <h2 className="mt-4 font-title text-3xl text-marron md:text-4xl">
            Un projet finançable jusqu'à 80 %
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-marron/90">
            Plusieurs dispositifs de subvention (État, Région, Département,
            fédération) permettent de financer jusqu'à 80 % d'un projet
            d'infrastructure. On vous aide à identifier les aides mobilisables
            pour votre territoire.
          </p>
        </div>
      </section>

      {/* ---------- Qui sommes-nous ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative order-2 flex h-full min-h-[320px] items-end overflow-hidden rounded-3xl md:order-1">
            {/* Fond : video equipe (admin: "Accueil - Video equipe"), sinon degrade */}
            {equipeParsed.type === "file" ? (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster={equipePoster || undefined}
              >
                <source src={equipeParsed.src} />
              </video>
            ) : equipeParsed.type === "youtube" || equipeParsed.type === "vimeo" ? (
              <iframe
                className="pointer-events-none absolute inset-0 h-full w-full"
                src={
                  equipeParsed.type === "youtube"
                    ? youtubeEmbedUrl(equipeParsed.id, { background: true })
                    : vimeoEmbedUrl(equipeParsed.id, { background: true })
                }
                title="Vidéo équipe Kabare Riders"
                allow="autoplay; encrypted-media"
                tabIndex={-1}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-marron to-ocre" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/75" />
            <span className="relative z-10 p-7 font-title text-3xl text-beige drop-shadow-lg">
              Kabare, une bande de potes née sur les spéciales
            </span>
          </div>
          <div className="order-1 md:order-2">
            <p className="font-body text-sm font-semibold uppercase tracking-[0.22em] text-ocre">
              Qui sommes-nous
            </p>
            <h2 className="mt-2 font-title text-4xl text-marron md:text-5xl">
              Une bande de potes, une vraie société
            </h2>
            <p className="mt-5 text-lg text-marron/90">
              Une bande de potes passionnés de VTT, devenue une société capable
              de concevoir, construire et faire vivre des projets VTT de A à Z.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/equipe"
                className="inline-block rounded-full bg-vert px-8 py-3 font-title text-xl text-marron shadow transition-transform hover:scale-105"
              >
                Notre histoire &rarr;
              </Link>
              <Link
                href="/contact"
                className="inline-block font-title text-xl text-ocre transition-colors hover:text-marron"
              >
                Parlons de votre projet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Apporteur de projet (commission) ---------- */}
      <section className="bg-marron py-16 text-beige">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <span className="inline-block rounded-full bg-ocre px-4 py-1 text-sm font-semibold uppercase tracking-wide text-beige">
            Recommandez un projet
          </span>
          <h2 className="mt-4 font-title text-3xl md:text-4xl">
            Vous nous apportez un projet ? On vous commissionne
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-beige/90">
            Événement, chantier ou piste : pour toute personne qui nous met en
            relation avec un projet qui se concrétise, nous versons une
            commission. Un simple contact peut suffire à tout lancer.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-ocre px-8 py-3 font-title text-xl text-beige transition-transform hover:scale-105"
          >
            Recommander un projet
          </Link>
        </div>
      </section>

      {/* ---------- Banniere KABARE SHOP (coming soon) ---------- */}
      <ShopBanner />
    </>
  );
}
