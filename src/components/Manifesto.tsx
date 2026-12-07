import { Asterisk } from "lucide-react";
import { RevealWords, SectionTag } from "./kit";

const lines = [
  "мы nx studio, небольшая команда из двух человек: x3gone и namraxx",
  "делаем цифровой дизайн, сайты, боты, discord сетапы, minecraft рендеры и скины",
  "работаем в чёрном и белом, без шаблонов и случайных цветов",
];

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative overflow-hidden px-6 py-24 scroll-mt-24 md:px-12 md:py-32">
      <Asterisk
        className="absolute -right-12 top-8 h-44 w-44 animate-rotate-slow text-paper/[0.04]"
        strokeWidth={0.5}
      />

      <SectionTag index="01" label="о студии" />

      <div className="max-w-6xl space-y-3 md:space-y-4">
        {lines.map((line, i) => (
          <RevealWords
            key={line}
            delay={i * 0.15}
            className="font-display text-lg font-semibold lowercase leading-[1.3] sm:text-2xl md:text-3xl md:leading-[1.25] lg:text-4xl"
            text={line}
          />
        ))}
      </div>
    </section>
  );
}
