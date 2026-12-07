import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, SectionTag } from "./kit";

export default function Works() {
  return (
    <section id="work" className="relative px-6 py-24 scroll-mt-24 md:px-12 md:py-32">
      <SectionTag index="03" label="работы" />

      <div className="mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display text-2xl font-extrabold lowercase leading-tight tracking-tight sm:text-3xl md:text-5xl lg:text-6xl"
        >
          где смотреть примеры
        </motion.h2>
      </div>

      <motion.a
        href="https://t.me/nx_studio"
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        data-hover
        className="group relative flex min-h-[55vh] flex-col items-center justify-center overflow-hidden border border-white/10 p-10 text-center transition-colors duration-500 hover:bg-paper hover:text-ink md:min-h-[65vh] md:p-20"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="relative flex h-16 w-16 items-center justify-center border border-current md:h-20 md:w-20"
        >
          <ArrowUpRight
            className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45 md:h-8 md:w-8"
            strokeWidth={1.5}
          />
        </motion.div>

        <p className="relative mt-8 max-w-xl font-display text-2xl font-bold lowercase leading-tight sm:text-3xl md:text-5xl">
          все работы и примеры товаров в telegram канале
        </p>

        <p className="relative mt-5 font-mono text-xs opacity-60 md:text-sm">
          t.me/nx_studio
        </p>

        <p className="relative mt-8 font-mono text-[11px] opacity-40">
          ( нажми, чтобы перейти )
        </p>
      </motion.a>
    </section>
  );
}
