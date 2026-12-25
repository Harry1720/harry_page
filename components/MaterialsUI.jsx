"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FileText, ChevronLeft, ChevronRight } from "lucide-react";

export const CourseCard = ({ course, onOpen }) => {
  const [noCover, setNoCover] = useState(false);
  // Số "tờ" xếp phía sau bìa: tài liệu càng nhiều trang, xấp càng dày
  const pages = Number(course.pages) || 0;
  const sheets = pages > 200 ? 3 : pages > 80 ? 2 : 1;
  const stack = Array.from(
    { length: sheets },
    (_, i) => `${(i + 1) * 4}px ${(i + 1) * 4}px 0 rgba(255,255,255,${0.35 - i * 0.1})`
  ).join(", ");

  return (
    <motion.button
      layout
      type="button"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => onOpen(course)}
      className="group flex w-full min-w-0 items-stretch gap-4 sm:gap-5 rounded-xl p-3 text-left transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <div
        style={{ boxShadow: stack }}
        className="relative h-28 w-20 sm:h-32 sm:w-24 shrink-0 rounded-sm bg-white/90 transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-2"
      >
        {noCover || !course.driveId ? (
          <FileText className="absolute inset-0 m-auto text-black/30" size={28} />
        ) : (
          <Image
            src={`https://drive.google.com/thumbnail?id=${course.driveId}&sz=w240`}
            alt=""
            width={96}
            height={128}
            unoptimized
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setNoCover(true)}
            className="h-full w-full rounded-sm object-cover object-top"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div>
          <h3 className="line-clamp-2 text-base sm:text-lg font-bold leading-snug text-white/90 group-hover:text-accent">
            {course.title}
          </h3>
          <p className="mt-1 text-sm text-white/50">{course.category}</p>
        </div>
        <div className="font-mono text-xs text-white/50">
          <p className="line-clamp-2">{course.tags.join(", ")}</p>
          <p className="mt-1">
            {course.format}, {course.pages} {course.pageLabel}, {course.year}
          </p>
        </div>
      </div>
    </motion.button>
  );
};

export const CategoryBar = ({ options, courses, active, onChange }) => {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ left: false, right: false });

  // Kiểm tra còn chip bị ẩn ở bên nào để hiện nút và làm mờ mép đó
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options, courses]);

  const slide = (direction) =>
    ref.current.scrollBy({ left: direction * ref.current.clientWidth * 0.6, behavior: "smooth" });

  const mask = `linear-gradient(to right, ${edge.left ? "transparent, black 48px" : "black"}, ${
    edge.right ? "black calc(100% - 48px), transparent" : "black"
  })`;

  const arrowClass =
    "flex h-9 shrink-0 items-center justify-center text-white/80 transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-25";

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => slide(-1)} disabled={!edge.left} aria-label="Cuộn sang trái" className={arrowClass}>
        <ChevronLeft size={16} />
      </button>

      <div
        ref={ref}
        onScroll={update}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none]"
      >
        {options.map(({ value, label }) => {
          const count =
            value === "All"
              ? courses.length
              : courses.filter((c) => c.categoryKey === value || c.category === value).length;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active === value}
              onClick={(e) => {
                onChange(value);
                e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
              }}
              className={`h-9 shrink-0 whitespace-nowrap rounded-full px-4 font-mono text-sm transition-colors ${
                active === value ? "bg-accent font-bold text-primary" : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {label} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <button type="button" onClick={() => slide(1)} disabled={!edge.right} aria-label="Cuộn sang phải" className={arrowClass}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
};