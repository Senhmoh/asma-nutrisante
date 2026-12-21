import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type BoutonProps = {
  href: string;
  children: ReactNode;
  couleur?: "sapin" | "creme" | "corail";
  externe?: boolean;
  className?: string;
};

/** Bouton-lien, suivi d'une flèche. Les liens externes s'ouvrent dans un nouvel onglet. */
export function Bouton({
  href,
  children,
  couleur = "sapin",
  externe = false,
  className = "",
}: BoutonProps) {
  const classes = `bouton bouton--${couleur} ${className}`.trim();
  const contenu = (
    <>
      {children}
      <span className="fleche" aria-hidden="true">
        →
      </span>
    </>
  );

  if (externe) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {contenu}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {contenu}
    </Link>
  );
}

type ApparitionProps = {
  children: ReactNode;
  delai?: number;
  className?: string;
};

/** Enveloppe un bloc pour qu'il apparaisse en douceur au défilement. */
export function Apparition({ children, delai = 0, className }: ApparitionProps) {
  return (
    <div data-reveal="" className={className} style={{ "--d": `${delai}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Décalage d'animation pour les éléments du premier écran. */
export const retard = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
