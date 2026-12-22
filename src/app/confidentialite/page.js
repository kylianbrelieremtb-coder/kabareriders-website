export const metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de SAS KABARE (Kabare Riders) : données collectées via le formulaire de contact, finalité, conservation et vos droits RGPD.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="font-title text-4xl text-marron md:text-5xl">Politique de confidentialité</h1>

      <div className="mt-8 space-y-8 text-marron/90">
        <section>
          <p>
            SAS KABARE (« Kabare Riders ») attache de l'importance à la protection de vos
            données personnelles. Cette page explique quelles données nous collectons,
            pourquoi, et quels sont vos droits.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Données collectées</h2>
          <p className="mt-3">
            Nous collectons uniquement les informations que vous nous transmettez via le
            formulaire de contact : prénom, nom, structure, fonction, commune, téléphone,
            email, créneau d'appel souhaité et les éléments décrivant votre projet.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Finalité et base légale</h2>
          <p className="mt-3">
            Ces données servent exclusivement à traiter votre demande, à préparer notre
            échange et à vous recontacter à ce sujet. La base légale est votre consentement
            et notre intérêt légitime à répondre à une sollicitation commerciale.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Destinataires et sous-traitants</h2>
          <p className="mt-3">
            Vos données ne sont jamais vendues ni transmises à des tiers à des fins
            commerciales. Elles sont traitées par nos prestataires techniques
            (hébergement, acheminement des emails, prise de rendez-vous) uniquement pour
            faire fonctionner le site et vous répondre.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Conservation</h2>
          <p className="mt-3">
            Vos données sont conservées le temps nécessaire au traitement de votre demande,
            puis archivées ou supprimées conformément aux durées légales applicables.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Vos droits</h2>
          <p className="mt-3">
            Conformément au RGPD, vous disposez d'un droit d'accès, de rectification,
            d'effacement, de limitation et d'opposition sur vos données. Pour les exercer,
            écrivez-nous à{" "}
            <a href="mailto:contact@kabareriders.com" className="text-ocre link-underline">contact@kabareriders.com</a>.
          </p>
        </section>

        <section>
          <h2 className="font-title text-2xl text-ocre">Cookies</h2>
          <p className="mt-3">
            Le site n'utilise pas de cookies publicitaires. Seuls des cookies techniques
            nécessaires au bon fonctionnement du site et, le cas échéant, à la mesure
            d'audience peuvent être déposés.
          </p>
        </section>
      </div>
    </div>
  );
}
