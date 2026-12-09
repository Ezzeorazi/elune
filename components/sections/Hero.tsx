"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import ChristmasLights from "@/components/christmas/ChristmasLights";
import { HangingOrnaments } from "@/components/christmas/Ornaments";

export default function Hero({ christmas = false }: { christmas?: boolean }) {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cream"
    >
      {/* Decorative background circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-24 w-80 h-80 rounded-full bg-warm-beige/40 blur-3xl" />
        <div className="absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-sage/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-125 sm:h-125 md:w-175 md:h-175 rounded-full border border-warm-beige/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-soft-gold/20" />
      </div>

      {christmas && (
        <>
          <ChristmasLights className="absolute top-16 md:top-20 inset-x-0 z-[1]" count={32} />
          <HangingOrnaments className="top-24 md:top-28" />
        </>
      )}

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl">
        {/* Lotus */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <img src="/isotipo-elune-flor-loto.svg" alt="" className="h-12 md:h-16 w-auto mb-6" />
        </motion.div>

        {christmas && (
          <motion.span
            className="text-shimmer font-sans text-[11px] sm:text-xs tracking-[0.45em] uppercase mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            ✦ Navidad 2026 ✦
          </motion.span>
        )}

        {/* Brand name */}
        <motion.h1
          className="font-serif text-7xl sm:text-8xl md:text-[10rem] tracking-[0.15em] text-dark leading-none mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          ELUNÈ
        </motion.h1>

        {/* Divider */}
        <motion.div
          className="w-24 h-px bg-soft-gold mb-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Tagline */}
        <motion.p
          className="font-serif text-xl md:text-2xl text-taupe italic tracking-wide mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          El arte de regalar con intención
        </motion.p>

        {/* Focus line */}
        <motion.p
          className="font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-soft-gold -mt-6 mb-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Jabones personalizados para regalos y eventos
        </motion.p>

        {/* CTA */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link
            href={christmas ? "/#navidad" : "/#productos"}
            className="inline-block bg-dark text-cream font-sans text-sm tracking-[0.2em] uppercase px-8 py-3.5 hover:bg-soft-gold transition-colors duration-500"
          >
            {christmas ? "Colección Navidad" : "Ver colección"}
          </Link>
          <Link
            href="/#eventos"
            className="inline-block border border-dark text-dark font-sans text-sm tracking-[0.2em] uppercase px-8 py-3.5 hover:border-soft-gold hover:text-soft-gold transition-colors duration-500"
          >
            Regalos y eventos
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-taupe"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="font-sans text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={18} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
