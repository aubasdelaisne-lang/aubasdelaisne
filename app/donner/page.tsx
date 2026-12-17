"use client"

import { motion } from "framer-motion"
import { Phone, Calendar, Check, AlertCircle } from "lucide-react"
import { ITEMS, SITE } from "@/lib/constants"
import ShineSweep from "@/components/ui/ShineSweep"
import StepsTimeline from "@/components/ui/StepsTimeline"
import ScrollFilaments from "@/components/ui/ScrollFilaments"
import RevealText from "@/components/ui/RevealText"
import ArcDivider from "@/components/ui/ArcDivider"

export default function DonnerPage() {

  return (
    <>
      {/* Hero */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-10 px-4 md:px-8 bg-paper overflow-x-clip">
        <div className="max-w-[1300px] mx-auto">
          <div className="spotlight relative bg-sage paper-texture border-2 border-ink/10 p-8 sm:p-10 md:p-16 text-center rounded-tl-[60px] sm:rounded-tl-[100px] rounded-br-[60px] sm:rounded-br-[100px] overflow-hidden">
            <ShineSweep />
            <div className="relative z-10">
              <div className="text-[11px] tracking-[0.3em] uppercase text-paper/80 font-semibold">
                Faire un don
              </div>
              <h1
                className="mt-4 font-display font-medium text-paper leading-[1.05]"
                style={{ fontSize: "clamp(2rem, 1rem + 3.5vw, 3.75rem)" }}
              >
                <span className="block overflow-hidden pb-[0.12em]">
                  <motion.span
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="block"
                  >
                    Donnez vos objets
                    <br />
                    à Château-Thierry.
                  </motion.span>
                </span>
              </h1>
              <p className="mt-6 max-w-xl mx-auto text-paper/85 text-[15px] leading-relaxed">
                Vos affaires dont vous n'avez plus besoin peuvent servir à
                d'autres. Déposez-les ou faites-les collecter — on s'occupe du
                reste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 md:px-8 bg-paper">
        <ScrollFilaments variant="light" />
        <div className="relative z-10 max-w-[1100px] mx-auto">
          <div className="text-center mb-14">
            <div className="text-[11px] tracking-[0.3em] uppercase text-sage-deep font-semibold">
              Le processus
            </div>
            <h2
              className="mt-4 font-display font-medium text-sage-deep leading-[1.1]"
              style={{ fontSize: "clamp(1.8rem, 0.9rem + 2.6vw, 3rem)" }}
            >
              <RevealText delay={0.1} immediate>Quatre étapes simples.</RevealText>
            </h2>
          </div>

          <StepsTimeline />
        </div>
      </section>

      {/* Objets acceptés + Horaires */}
      <ArcDivider top="text-paper" bottom="bg-cream-soft" />
      <section className="py-16 px-4 md:px-8 bg-cream-soft">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative bg-paper border-2 border-ink/10 hover:border-terracotta/40 rounded-tl-[40px] rounded-br-[40px] p-8 cursor-default overflow-hidden transition-colors"
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(260px_circle_at_center,rgba(25,20,101,0.15),transparent_65%)]" />
            <div className="relative text-[11px] uppercase tracking-[0.25em] text-sage-deep font-semibold mb-5">
              Objets acceptés
            </div>
            <div className="relative flex flex-wrap gap-2 mb-5">
              {ITEMS.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -2, scale: 1.05, backgroundColor: "#191465", color: "#fafaff" }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] bg-cream-soft border border-ink/10 rounded-full cursor-default transition-colors"
                >
                  <Check size={11} strokeWidth={2.5} className="text-sage-deep" />
                  {item}
                </motion.span>
              ))}
            </div>
            <div className="relative flex items-start gap-2 text-[12px] text-ink-soft">
              <AlertCircle size={13} strokeWidth={1.5} className="text-terracotta shrink-0 mt-0.5" />
              <span>
                Les objets doivent être en bon état. Nous nous réservons le droit de
                refuser certains dons.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="group relative bg-sage paper-texture border-2 border-ink/10 hover:border-terracotta-soft/60 rounded-tl-[40px] rounded-br-[40px] p-8 cursor-default overflow-hidden transition-colors"
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(260px_circle_at_center,rgba(255,255,255,0.18),transparent_65%)]" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-paper/80 font-semibold mb-5">
                <Calendar size={13} strokeWidth={1.8} />
                Dépôt de dons
              </div>
              <p className="text-[15px] text-paper/90 leading-relaxed mb-4">
                Le dépôt de dons s&apos;effectue directement à la ressourcerie Au Bas de l&apos;Aisne, à Château-Thierry. Nous vous recommandons de <strong className="text-paper font-semibold">prendre rendez-vous</strong> afin de faciliter votre dépôt.
              </p>
              <p className="text-[13px] text-paper/70 leading-relaxed mb-2">
                {SITE.address}
              </p>
              <div className="mt-4 flex items-start gap-2 text-[13px] text-terracotta-soft">
                <AlertCircle size={14} strokeWidth={1.8} className="shrink-0 mt-0.5" />
                <span>
                  Les apports sans rendez-vous restent possibles, mais pourront être refusés selon nos disponibilités et nos capacités d&apos;accueil. Les meubles sont acceptés uniquement sur rendez-vous.
                </span>
              </div>
              <a
                href={SITE.phoneHref}
                className="mt-6 inline-flex items-center gap-2 bg-paper text-sage-deep px-5 py-2.5 text-[12px] tracking-[0.22em] uppercase font-bold rounded-full hover:bg-cream transition-colors"
              >
                <Phone size={12} strokeWidth={2} />
                {SITE.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact pour un don */}
      <ArcDivider top="text-cream-soft" bottom="bg-paper" />
      <section id="formulaire" className="relative overflow-hidden py-16 md:py-24 px-4 md:px-8 bg-paper">
        <ScrollFilaments variant="light" />
        <div className="relative z-10 max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="spotlight relative bg-sage paper-texture border-2 border-ink/10 p-10 md:p-16 text-center rounded-tl-[60px] md:rounded-tl-[80px] rounded-br-[60px] md:rounded-br-[80px] overflow-hidden"
          >
            <ShineSweep delay={0.3} />
            <div className="relative z-10">
              <div className="text-[11px] tracking-[0.3em] uppercase text-paper/70 font-semibold mb-5">
                Faire un don
              </div>
              <h2 className="font-display font-medium text-4xl md:text-5xl text-paper leading-[1.05]">
                Un appel, c'est parti.
              </h2>
              <p className="mt-5 text-paper/85 text-[15px] max-w-md mx-auto leading-relaxed">
                Un coup de fil pour caler votre dépôt, et tout est plus simple.
                Pour les meubles, le rendez-vous est indispensable.
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-8 inline-flex items-center justify-center gap-3 bg-paper text-sage-deep px-7 py-4 rounded-full font-display font-bold text-2xl tracking-[0.08em] tabular-nums hover:bg-cream transition-colors"
              >
                <Phone size={20} strokeWidth={2} className="text-terracotta" />
                {SITE.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
