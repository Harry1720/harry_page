"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";

const sites = [
  {
    name: "HarryHub",
    url: "https://learn-with-harry.vercel.app/",
    image: "/sites/harryhub.png",
    vi: { text: "Ghi chú bài học trình bày theo chương, đọc và ôn lại từng phần.", meta: "9 môn, 65 chương" },
    en: { text: "Study notes organised by chapter, easy to read and revisit.", meta: "9 courses, 65 chapters" },
  },
  {
    name: "Kho tài liệu IT",
    url: "https://harrybao-kho-tai-lieu.vercel.app/",
    image: "/sites/kho-tai-lieu.png",
    vi: { text: "Slide, giáo trình, bài tập và đề thi gom theo từng môn.", meta: "49 môn, hơn 2.400 tài liệu" },
    en: { text: "Slides, textbooks, exercises and past exams for each course.", meta: "49 courses, 2,400+ files" },
  },
];

export default function LearningSites() {
  const { locale, t } = useI18n();
  const lang = locale === "en" ? "en" : "vi";

  return (
    <div className="mt-20">
      <h2 className="text-2xl font-bold text-white">
        {t.work.learningSitesTitle}
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {sites.map((site) => (
          <a
            key={site.url}
            href={site.url}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-colors hover:border-accent/60"
          >
            <div className="relative aspect-[16/9] bg-black/30">
              <Image
                src={site.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-5">
              <h3 className="flex items-center justify-between text-xl font-bold text-white group-hover:text-accent">
                {site.name}
                <ArrowUpRight size={20} />
              </h3>
              <p className="mt-2 text-white/70">{site[lang].text}</p>
              <p className="mt-3 font-mono text-sm text-accent">{site[lang].meta}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}