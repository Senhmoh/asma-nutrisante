"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/**
 * Barre de réservation fixée en bas de l'écran sur mobile.
 * Elle apparaît après le premier écran et s'efface quand l'agenda est visible.
 */
export function StickyCta() {
  const [scrolled, setScrolled] = useState(false);
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });

    const booking = document.getElementById("rendez-vous");
    const observer = new IntersectionObserver(
      ([entry]) => setBookingVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    if (booking) observer.observe(booking);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const visible = scrolled && !bookingVisible;

  return (
    <div className="rdv-fixe" aria-hidden={!visible}>
      <Link href="/#rendez-vous" tabIndex={visible ? 0 : -1} className="bouton bouton--corail">
        Prendre rendez-vous · {site.consultation.price}
      </Link>
    </div>
  );
}
