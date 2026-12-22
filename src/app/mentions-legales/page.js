export const metadata = {
  title: "Mentions légales — SAS KABARE",
  description:
    "Mentions légales de SAS KABARE (Kabare Riders) : éditeur, siège social, RCS Avignon 131 310 989, hébergeur et contact.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="font-title text-4xl text-marron md:text-5xl">Mentions légales</h1>

      <div className="mt-8 space-y-8 text-marron/90">
        <section>
          <h2 className="font-title text-2xl text-ocre">Éditeur du site</h2>
          <p className="mt-3">
            Le site <strong>kabareriders.com</strong> est édité par :
          </p>
          <ul className="mt-3 space-y-1">
            <li><strong>SAS KABARE</strong> (marque commerciale « Kabare Riders »)</li>
            <li>Société par actions simplifiée (SAS) au capital de 1 000 €</li>
            <li>Siège social : 366 Chemin des Chênes Blancs, 84490 Saint-Saturnin-lès-Apt, France</li>
            <li>RCS Avignon 131 310 989 — SIREN 131 310 989</li>
            <li>N° d'identification européen (EUID) : FR8401.131310989</li>
            <li>Courriel : <a href="mailto:contact@kabareriders.com" className="text-ocre link-underline">contact@kabareriders.com</a></li>
          </ul>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Direction de la publication</h2>
          <p className="mt-3">
            Directeur de la publication : M. Kylian Brelière, Président de SAS KABARE.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Hébergement</h2>
          <p className="mt-3">
            Le site est hébergé par <strong>Vercel Inc.</strong><br />
            440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-ocre link-underline">vercel.com</a>
          </p>
          <p className="mt-3">
            Le nom de domaine est géré par OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Propriété intellectuelle</h2>
          <p className="mt-3">
            L'ensemble des contenus présents sur ce site (textes, logos, images, vidéos,
            graphismes) est la propriété de SAS KABARE, sauf mention contraire, et est
            protégé par le droit de la propriété intellectuelle. Toute reproduction ou
            représentation, totale ou partielle, sans autorisation écrite est interdite.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Données personnelles</h2>
          <p className="mt-3">
            Les informations transmises via le formulaire de contact servent uniquement à
            traiter votre demande et à vous recontacter. Pour en savoir plus sur le
            traitement de vos données et vos droits, consultez notre{" "}
            <a href="/confidentialite" className="text-ocre link-underline">politique de confidentialité</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
