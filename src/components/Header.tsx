"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";
import { GlypheInstagram } from "./illustrations";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="entete">
      <div className="page entete__barre">
        <Link
          href="/"
          className="entete__logo"
          aria-label={`${site.name}, retour à l'accueil`}
          onClick={close}
        >
          <Image src="/logo.png" alt={site.name} width={1004} height={274} priority sizes="180px" />
        </Link>

        <nav className="entete__nav" aria-label="Navigation principale">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="entete__actions">
          {/* Instagram, toujours visible hors du menu : un rond corail, comme les points du logo. */}
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="entete__insta"
          >
            <span className="entete__insta-rond">
              <GlypheInstagram />
            </span>
            <span className="entete__insta-texte">
              Instagram : @{site.instagramHandle}
            </span>
          </a>
          <Link href="/#rendez-vous" className="bouton bouton--corail entete__rdv" onClick={close}>
            Prendre rendez-vous
          </Link>
          <button
            type="button"
            className="entete__menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      <div id="menu-mobile" className="entete__panneau" hidden={!open}>
        <nav className="page" aria-label="Navigation mobile">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#rendez-vous" className="bouton bouton--corail" onClick={close}>
            Prendre rendez-vous · {site.consultation.price}
          </Link>
        </nav>
      </div>
    </header>
  );
}
