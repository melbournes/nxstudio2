import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Send } from "lucide-react";
import { EASE } from "./kit";

const words = [
  { text: "nx", delay: 0.25 },
  { text: "studio", delay: 0.25 + 2 * 0.045 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      id="studio"
      className="relative flex min-h-svh flex-col overflow-hidden pt-24"
    >
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,transparent_0%,#0a0a0a_72%)]" />

      <motion.div
        style={{ y, opacity }}
        className="relative flex flex-1 flex-col px-6 md:px-12"
      >
        <div className="flex flex-1 flex-col justify-center">
        <h1 className="flex flex-wrap items-baseline gap-x-[0.18em] font-display text-[clamp(3rem,14vw,11rem)] font-extrabold lowercase leading-[0.96] tracking-tight">
          {words.map((word, wi) => (
            <span
              key={wi}
              className="inline-block whitespace-nowrap overflow-hidden align-baseline pb-[0.12em] -mb-[0.12em]"
            >
              {word.text.split("").map((c, i) => (
                <motion.span
                  key={`${wi}-${i}`}
                  className="inline-block will-change-transform"
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: word.delay + i * 0.04, ease: EASE }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
          className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-base font-medium lowercase text-paper/50 sm:text-lg md:text-xl"
        >
          <span>
            x3gone <span className="text-paper/30">&amp;</span> namraxx
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05, ease: EASE }}
          className="mt-5 max-w-xl font-mono text-xs leading-relaxed text-paper/60 sm:text-[13px] md:text-sm"
        >
          дизайн, разработка, брендинг, discord-сетапы, готовые боты, minecraft-рендеры и скины
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: EASE }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <a
            href="https://t.me/nx_studio_shop_bot"
            target="_blank"
            rel="noreferrer"
            data-hover
            className="group inline-flex w-full items-center justify-center gap-3 bg-paper px-5 py-4 text-ink transition-colors hover:bg-paper/80 sm:w-auto"
          >
            <Send className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.7} />
            <span className="font-display text-sm font-bold lowercase">заказать в telegram-боте</span>
            <span className="hidden font-mono text-[10px] text-ink/50 sm:inline">@nx_studio_shop_bot</span>
          </a>

          <a
            href="https://t.me/nx_studio_otziv"
            target="_blank"
            rel="noreferrer"
            data-hover
            className="group inline-flex w-full items-center justify-center gap-2 border border-white/15 px-5 py-4 text-paper transition-colors hover:bg-white/5 sm:w-auto"
          >
            <span className="font-display text-sm font-bold lowercase">смотреть отзывы</span>
          </a>
        </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.45 }}
          className="flex items-end justify-between gap-4 border-t border-white/10 pt-5 md:gap-6 md:pt-6"
        >
          <div className="grid grid-cols-3 gap-5 md:gap-8">
            {[
              { k: "проектов", v: "30+" },
              { k: "в команде", v: "02" },
              { k: "онлайн", v: "24/7" },
            ].map((s) => (
              <div key={s.k}>
                <p className="font-mono text-[10px] text-paper/40">{s.k}</p>
                <p className="mt-0.5 font-display text-sm font-bold md:text-lg">{s.v}</p>
              </div>
            ))}
          </div>

          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="hidden items-center gap-2 font-mono text-[11px] text-paper/45 sm:flex"
          >
            листай вниз
            <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
