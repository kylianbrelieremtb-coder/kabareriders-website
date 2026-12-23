import Link from "next/link";
import VideoBlock from "@/components/VideoBlock";
import { getContent } from "@/lib/content";

// Rendu a la demande : les videos modifiees dans /admin s'affichent sans rebuild.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Expertises : création de pistes VTT, bike parks, événements et shows",
  description:
    "KABARE (Kabare Riders) conçoit et construit des pistes VTT et bike parks (pumptrack, dual, descente, enduro, jump line), assure l'entretien et la rénovation, organise des événements et des shows VTT dans le Luberon et le Vaucluse.",
};

const TRACES = [
  { t: "Pumptrack", d: "Boucle de bosses et virages relevés, pour tous les âges." },
  { t: "Dual / slalom", d: "Deux lignes côte à côte, spectaculaire en compétition." },
  { t: "Descente / enduro", d: "Tracés techniques qui exploitent le dénivelé naturel." },
  { t: "Jump line", d: "Enchaînement de sauts progressifs, du débutant au confirmé." },
  { t: "Bike park complet", d: "Plusieurs pistes de niveaux variés sur un même site." },
  { t: "Tracés d'initiation", d: "Parcours accessibles dès le plus jeune âge, en sécurité." },
];

const METHODE = [
  { n: "01", t: "Étude du terrain", d: "Relevé, dénivelé, sol, usages et public visé." },
  { n: "02", t: "Conception", d: "Plan du tracé et des modules, pensé pour le flow et la sécurité." },
  { n: "03", t: "Terrassement", d: "Façonnage à la pelle mécanique, des centaines de tonnes de terre." },
  { n: "04", t: "Shape & finition", d: "Compactage, finition à la main, calage des appuis." },
  { n: "05", t: "Réception", d: "Tests riders, ajustements et livraison clé en main." },
];

export default async function ServicesPage() {
  const { videos } = await getContent();

  return (
    <div>
      {/* ---------- En-tête ---------- */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-6 md:px-8">
        <p className="font-body text-sm font-semibold uppercase tracking-[0.22em] text-ocre">
          Ce qu'on fait
        </p>
        <h1 className="mt-2 font-title text-4xl text-marron md:text-6xl">Nos expertises</h1>
        <p className="mt-4 max-w-3xl text-lg text-marron/90">
          De la conception d'une piste à son animation et sa mise en valeur, on
          couvre tout le cycle d'un projet VTT, de manière professionnelle, pour
          les collectivités, les stations et les partenaires privés.
        </p>
      </section>

      {/* ========== 1. CRÉATION DE PISTES ========== */}
      <section id="pistes" className="scroll-mt-24 bg-beige2/60 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <VideoBlock video={videos["service-pistes"]} square background className="mx-auto max-w-md" />
            <div>
              <span className="font-title text-5xl text-vert/60">01</span>
              <h2 className="mt-1 font-title text-3xl text-ocre md:text-4xl">Création de pistes</h2>
              <p className="mt-3 leading-relaxed text-marron/90">
                Tous types de tracés VTT, adaptés au terrain et au public visé.
                On conçoit et on construit des pistes qui roulent, qui durent et
                qui font revenir les riders.
              </p>
            </div>
          </div>

          {/* Types de tracés */}
          <h3 className="mt-14 font-title text-2xl text-marron md:text-3xl">Tous types de tracés</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRACES.map((x) => (
              <div key={x.t} className="rounded-2xl bg-carte p-5 ring-1 ring-marron/10">
                <h4 className="font-title text-xl text-marron">{x.t}</h4>
                <p className="mt-1 text-sm text-marron/80">{x.d}</p>
              </div>
            ))}
          </div>

          {/* Méthode */}
          <h3 className="mt-14 font-title text-2xl text-marron md:text-3xl">
            De l'idée au premier tour de roue
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {METHODE.map((x) => (
              <div key={x.n} className="rounded-2xl bg-white/60 p-5 ring-1 ring-marron/10">
                <span className="font-title text-3xl text-vert/70">{x.n}</span>
                <h4 className="mt-1 font-title text-lg text-marron">{x.t}</h4>
                <p className="mt-1 text-sm text-marron/80">{x.d}</p>
              </div>
            ))}
          </div>

          {/* Entretien & engins */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-marron p-7 text-beige">
              <h3 className="font-title text-2xl">Entretien & rénovation</h3>
              <p className="mt-3 text-sm text-beige/90">
                Une piste vit et s'use. On assure l'entretien courant et la
                rénovation des tracés existants (reprise des bosses, drainage,
                remise en forme des virages) pour garder un spot sûr et agréable
                saison après saison. On peut aussi reprendre une piste qu'on n'a
                pas construite.
              </p>
            </div>
            <div className="rounded-2xl bg-marron p-7 text-beige">
              <h3 className="font-title text-2xl">Nos engins & notre savoir-faire</h3>
              <p className="mt-3 text-sm text-beige/90">
                Pelle mécanique pour le terrassement, compactage pour la
                tenue dans le temps, finition à la main pour les appuis et les
                courbes. On sait implanter un tracé sur le terrain et le rendre
                cohérent du haut en bas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 2. ÉVÉNEMENTS ========== */}
      <section id="evenements" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="md:order-2">
              <VideoBlock video={videos["service-evenements"]} square background className="mx-auto max-w-md" />
            </div>
            <div className="md:order-1">
              <span className="font-title text-5xl text-vert/60">02</span>
              <h2 className="mt-1 font-title text-3xl text-ocre md:text-4xl">Organisation d'événements</h2>
              <p className="mt-3 leading-relaxed text-marron/90">
                Courses, compétitions et animations VTT, conçues et gérées de A à
                Z : préparation du site, sécurité, speaker, chronométrage et
                ambiance. On fait de votre événement un vrai temps fort.
              </p>
              <Link
                href="/evenements"
                className="mt-5 inline-block rounded-full bg-vert px-6 py-2.5 font-title text-lg text-marron transition-transform hover:scale-105"
              >
                Voir nos événements &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 3. SHOWS & INITIATIONS ========== */}
      <section id="shows" className="scroll-mt-24 bg-beige2/60 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <VideoBlock video={videos["service-shows"]} square background className="mx-auto max-w-md" />
            <div>
              <span className="font-title text-5xl text-vert/60">03</span>
              <h2 className="mt-1 font-title text-3xl text-ocre md:text-4xl">Shows & initiations</h2>
              <p className="mt-3 leading-relaxed text-marron/90">
                Démonstrations freestyle, module airbag, ateliers et stages : on
                fait le spectacle et on fait découvrir les sensations du VTT, en
                toute sécurité, aux petits comme aux grands.
              </p>
              <ul className="mt-4 grid gap-2 text-sm text-marron/90 sm:grid-cols-2">
                <li className="rounded-xl bg-carte px-4 py-2 ring-1 ring-marron/10">Démos freestyle</li>
                <li className="rounded-xl bg-carte px-4 py-2 ring-1 ring-marron/10">Module airbag</li>
                <li className="rounded-xl bg-carte px-4 py-2 ring-1 ring-marron/10">Ateliers découverte</li>
                <li className="rounded-xl bg-carte px-4 py-2 ring-1 ring-marron/10">Stages & initiations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 4. COMMUNICATION (force incluse) ========== */}
      <section id="communication" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="rounded-3xl bg-marron p-8 text-beige md:p-10">
            <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-ocreclair">
              Notre différence
            </span>
            <h2 className="mt-2 font-title text-3xl md:text-4xl">
              La communication incluse dans chaque projet
            </h2>
            <p className="mt-3 max-w-3xl text-beige/90">
              On ne vend pas la communication comme un service à part : elle est
              incluse dans chaque chantier et chaque événement. Photo, vidéo,
              réseaux — on valorise votre projet et on vous donne une visibilité
              immédiate, en images avec notre partenaire 1910 Frame.
            </p>
            <a
              href="https://frames1910.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full border-2 border-beige/70 px-6 py-2.5 font-title text-lg text-beige transition-colors hover:bg-beige hover:text-marron"
            >
              Découvrir 1910 Frame &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Financement ---------- */}
      <section className="bg-vert/20 py-14">
        <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
          <span className="inline-block rounded-full bg-vert px-4 py-1 text-sm font-semibold uppercase tracking-wide text-marron">
            Financement
          </span>
          <h2 className="mt-4 font-title text-3xl text-marron md:text-4xl">
            Des projets subventionnables jusqu'à 80 %
          </h2>
          <p className="mx-auto mt-3 max-w-3xl leading-relaxed text-marron/90">
            La plupart de nos projets sont financés grâce à des aides publiques.
            Plusieurs dispositifs (État, Région, Département, fédération)
            permettent de financer jusqu'à 80 % d'un projet d'infrastructure. On
            vous accompagne pour identifier les aides mobilisables pour votre
            territoire.
          </p>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-8">
        <div className="rounded-3xl bg-marron p-8 text-center text-beige md:p-12">
          <h2 className="font-title text-3xl md:text-4xl">Un projet de piste ou d'événement ?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-beige/90">
            Discutons de votre territoire et de vos besoins. On construit une
            proposition sur mesure.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-ocre px-8 py-3 font-title text-xl text-beige transition-transform hover:scale-105"
          >
            Parler de votre projet
          </Link>
        </div>
      </section>
    </div>
  );
}
