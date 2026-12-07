import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, SectionTag } from "./kit";

const services = [
  {
    n: "01",
    title: "веб-дизайн",
    desc: "интерфейсы, которые выглядят дорого: смелая типографика, чистая сетка и ноль лишнего",
    tags: "ui/ux лендинги магазины",
  },
  {
    n: "02",
    title: "разработка",
    desc: "быстрые сборки на react с аккуратным моушеном, грузятся быстро и двигаются плавно",
    tags: "react framer motion seo",
  },
  {
    n: "03",
    title: "брендинг",
    desc: "айдентика в чёрно-белом: логотипы, обложки и полные комплекты для соцсетей",
    tags: "логотип обложки киты",
  },
  {
    n: "04",
    title: "discord",
    desc: "серверы, боты, магазины и полные сетапы, от комьюнити до готового магазина",
    tags: "серверы боты магазины",
  },
  {
    n: "05",
    title: "готовые телеграм-боты",
    desc: "парсеры mrkt и portal, готовые шопы: настраиваем и отдаём под ключ, сразу в работу",
    tags: "парсеры mrkt portal шопы",
  },
  {
    n: "06",
    title: "майнкрафт-рендеры",
    desc: "стильные чёрно-белые рендеры: сцены, обложки, постеры и превью для каналов и серверов",
    tags: "сцены обложки превью",
  },
  {
    n: "07",
    title: "скины в майнкрафте",
    desc: "авторские скины от профессионала с 100+ положительными отзывами, делается без ИИ своими руками",
    tags: "вручную без ИИ 100+ отзывов",
  },
  {
    n: "08",
    title: "моушн",
    desc: "анимация и микро-взаимодействия, которые делают продукт живым",
    tags: "анимация 3d интерфейсы",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-paper px-6 py-24 text-ink scroll-mt-24 md:px-12 md:py-32"
    >
      <SectionTag index="02" label="услуги" className="text-ink/50" />

      <div className="mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display text-2xl font-extrabold lowercase leading-tight tracking-tight sm:text-3xl md:text-5xl lg:text-6xl"
        >
          что мы делаем
        </motion.h2>
      </div>

      <div>
        {services.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.6, delay: i * 0.04, ease: EASE }}
            data-hover
            className="group border-t border-ink/15 last:border-b"
          >
            <div className="grid grid-cols-[36px_1fr] items-start gap-x-4 gap-y-2 px-2 py-5 transition-colors duration-500 group-hover:bg-ink group-hover:text-paper md:grid-cols-[64px_1.1fr_1fr_60px] md:items-center md:gap-x-5 md:gap-y-3 md:px-4 md:py-8">
              <span className="pt-1 font-mono text-xs opacity-40 md:pt-0">{s.n}</span>
              <h3 className="font-display text-base font-bold lowercase leading-tight sm:text-xl md:text-2xl lg:text-3xl">
                {s.title}
              </h3>
              <div className="col-span-2 md:col-span-1">
                <p className="text-sm leading-relaxed opacity-60 md:max-w-md">{s.desc}</p>
                <p className="mt-2 font-mono text-[11px] opacity-40">{s.tags}</p>
              </div>
              <ArrowUpRight
                className="hidden h-6 w-6 justify-self-end transition-transform duration-500 group-hover:rotate-45 md:block"
                strokeWidth={1.5}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
