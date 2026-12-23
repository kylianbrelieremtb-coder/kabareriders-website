"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useShop } from "@/components/ShopOverlay";

const EXPERTISES = [
  { href: "/services#pistes", label: "Création de pistes" },
  { href: "/evenements", label: "Événements" },
  { href: "/services#shows", label: "Shows & initiations" },
];

// Liens du menu (ouvert via le bouton). On garde toutes les pages.
const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/equipe", label: "Équipe" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ logo }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { openShop } = useShop();

  // On ferme le menu a chaque changement de page
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // On masque le header sur l'espace admin
  if (pathname?.startsWith("/admin")) return null;

  // Logo du header : monogramme KR par defaut. Si l'admin a defini un logo
  // personnalise (autre que l'ancien badge par defaut), on le respecte.
  const adminLogo = logo && logo.trim();
  const logoSrc =
    adminLogo && adminLogo !== "/images/logo.png"
      ? adminLogo
      : "/images/logo-kr.png";

  const handleShop = () => {
    setOpen(false);
    openShop();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-beige/10 bg-marron/95 text-beige backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 md:px-8">
        {/* Logo en haut a gauche */}
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Logo Kabare Riders"
            className="h-9 w-auto md:h-10"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "inline";
            }}
          />
          <span className="font-title text-xl text-ocre" style={{ display: "none" }}>
            Kabare Riders
          </span>
        </Link>

        {/* A droite : CTA + bouton menu */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-ocre px-5 py-2 font-title text-base text-beige shadow-sm transition-transform hover:scale-105 sm:text-lg"
          >
            Réserver un appel
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="flex items-center gap-2 rounded-full border border-beige/25 px-3 py-2 transition-colors hover:border-beige/60"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-beige transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-beige transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-beige transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
            <span className="hidden font-title text-base sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Panneau de menu (ouvert au clic) */}
      {open && (
        <nav className="border-t border-beige/15 bg-marron">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
            <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
              {/* Colonne 1 : pages principales */}
              <ul className="space-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`block py-2 font-title text-2xl transition-colors hover:text-ocre ${
                        pathname === item.href ? "text-ocre" : "text-beige"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={handleShop}
                    className="flex items-center gap-2 py-2 text-left font-title text-2xl text-beige transition-colors hover:text-ocre"
                  >
                    Kabare Shop
                    <span className="rounded-full bg-vert px-2 py-0.5 font-body text-[10px] font-semibold uppercase tracking-wider text-marron">
                      Bientôt
                    </span>
                  </button>
                </li>
              </ul>

              {/* Colonne 2 : expertises */}
              <div>
                <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-ocreclair">
                  Nos expertises
                </p>
                <ul className="mt-2 space-y-1">
                  {EXPERTISES.map((sub) => (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        onClick={() => setOpen(false)}
                        className="block py-1.5 text-lg text-beige/90 transition-colors hover:text-ocre"
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
