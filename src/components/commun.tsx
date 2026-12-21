import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type BoutonProps = {
  href: string;
  children: ReactNode;
  couleur?: "sapin" | "creme" | "corail";
  externe?: boolean;
  className?: string;
};

/** Bouton-lien. Les liens externes s'ouvrent dans un nouvel onglet. */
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

/** Décalage d'animation pour les éléments du premier écran. */
export const retard = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
