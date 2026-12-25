"use client"
import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useMemo, useRef } from "react";
import DateTime from "@/components/DateTime";
import BackToTop from "@/components/BackToTop";
import DesignCredit from "@/components/DesignCredit";
import DrivePreviewModal from "@/components/DrivePreviewModal";
import { CourseCard, CategoryBar } from "@/components/MaterialsUI";
import { X, ExternalLink, Search, RotateCcw, SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";

const fullMaterialsUrl = "https://harrybao-kho-tai-lieu.vercel.app/";

const FilterSelect = ({ value, onChange, label, options, icon: Icon }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const changed = value !== "All" && value !== "default";
  const selectedOption = options.find(([optionValue]) => optionValue === value) || options[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border px-2.5 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-accent sm:text-sm ${
          open
            ? "border-accent/40 bg-white/10 text-white"
            : changed
              ? "border-accent/30 bg-accent/10 text-accent"
              : "border-transparent text-white/65 hover:bg-white/5 hover:text-white"
        }`}
      >
        {Icon && <Icon size={14} className="shrink-0" />}
        <span>{selectedOption?.[1]}</span>
        <ChevronDown
          size={14}
          className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 sm:left-auto sm:right-0 top-full z-50 mt-2 min-w-[210px] overflow-hidden rounded-xl bg-primary/45 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
          >
            {options.map(([optionValue, text]) => {
              const isSelected = optionValue === value;
              return (
                <li key={optionValue} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(optionValue);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left font-mono text-xs transition-colors sm:text-sm ${
                      isSelected
                        ? "bg-accent/15 font-semibold text-accent"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="whitespace-nowrap">{text}</span>
                    {isSelected && <Check size={14} className="shrink-0 text-accent" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const normalizeText = (value) =>
  String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();

const CoursesPage = () => {
  const { t, locale } = useI18n();
  const [activeDoc, setActiveDoc] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    document.title = `${t.page.titleMaterials} | Harry's Portfolio`;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute("content", t.page.descriptionMaterials);
    }
  }, [t.page.descriptionMaterials, t.page.titleMaterials]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/materials?lang=${locale}`, { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Failed to fetch materials");
        }

        const payload = await response.json();
        setCourses(payload.courses || []);
        setLoadError("");
      } catch {
        setLoadError(t.materials.loadError);
        setCourses([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadCourses();
  }, [locale, t.materials.loadError]);

  const handleOpen = (doc) => {
    if (isMobile) {
      window.open(
        `https://drive.google.com/file/d/${doc.driveId}/view?usp=sharing`,
        "_blank",
        "noreferrer"
      );
    } else {
      setActiveDoc(doc);
    }
  };

  const categoryOptions = useMemo(() => {
    const sortedCategories = Array.from(
      new Map(
        courses
          .filter((item) => item.categoryKey || item.category)
          .map((item) => [item.categoryKey || item.category, item.category || item.categoryKey])
      ),
      ([value, label]) => ({ value, label })
    ).sort((a, b) => a.label.localeCompare(b.label, locale));

    return [{ value: "All", label: t.materials.all }, ...sortedCategories];
  }, [courses, locale, t.materials.all]);

  const yearOptions = useMemo(
    () =>
      Array.from(
        new Set(courses.map((item) => String(item.year || "").trim()).filter(Boolean))
      ).sort((a, b) => Number(b) - Number(a)),
    [courses]
  );

  useEffect(() => {
    if (!categoryOptions.some((option) => option.value === activeCategory)) {
      setActiveCategory("All");
    }
  }, [activeCategory, categoryOptions]);

  const filteredCourses = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery);

    const matched = courses.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.categoryKey === activeCategory ||
        item.category === activeCategory;

      if (!matchesCategory) return false;

      if (selectedYear !== "All" && String(item.year) !== selectedYear) {
        return false;
      }

      if (selectedLanguage !== "All") {
        const normalizedTags = (item.tags || []).map((tag) => normalizeText(tag));
        const hasVi = normalizedTags.some((tag) => tag === "tieng viet" || tag === "vietnamese");
        const hasEn = normalizedTags.some((tag) => tag === "tieng anh" || tag === "english");

        if (selectedLanguage === "vi" && !hasVi) return false;
        if (selectedLanguage === "en" && !hasEn) return false;
      }

      if (!normalizedQuery) return true;

      const haystack = normalizeText(
        [
          item.title,
          ...(item.altTitles || []),
          item.category,
          item.year,
          item.code,
          ...(item.tags || []),
        ].join(" ")
      );
      return haystack.includes(normalizedQuery);
    });

    const compareByTitle = (a, b) =>
      String(a.title || "").localeCompare(String(b.title || ""), locale, {
        sensitivity: "base",
        numeric: true,
      });

    if (sortBy === "newest") {
      return [...matched].sort(
        (a, b) => Number(b.year || 0) - Number(a.year || 0) || compareByTitle(a, b)
      );
    }
    if (sortBy === "pagesDesc") {
      return [...matched].sort(
        (a, b) => Number(b.pages || 0) - Number(a.pages || 0) || compareByTitle(a, b)
      );
    }
    if (sortBy === "titleDesc") {
      return [...matched].sort((a, b) => compareByTitle(b, a));
    }

    return [...matched].sort(compareByTitle);
  }, [activeCategory, courses, locale, searchQuery, selectedLanguage, selectedYear, sortBy]);

  const hasActiveFilters =
    activeCategory !== "All" ||
    searchQuery.trim() !== "" ||
    selectedYear !== "All" ||
    selectedLanguage !== "All" ||
    sortBy !== "default";

  const resetAllFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSelectedYear("All");
    setSelectedLanguage("All");
    setSortBy("default");
  };

  const filteredCoursesWithLabels = filteredCourses.map((course) => ({
    ...course,
    category: course.category || course.categoryKey,
    tags: [...(course.tags || [])].sort((a, b) => a.localeCompare(b, locale)),
    pageLabel: t.materials.pages,
  }));

  return (
    <>
      <DateTime />
      <BackToTop />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.8, duration: 0.4, ease: "easeIn" } }}
        className="min-h-screen py-24"
      >
        <div className="container mx-auto w-full">
          {/* Marquee header */}
          <div className="relative overflow-hidden -mt-20 pointer-events-none select-none">
            <motion.div
              className="flex whitespace-nowrap"
              animate={{ x: [0, -1920] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex items-center shrink-0">
                  <h2
                    className="text-[66px] sm:text-[96px] md:text-[120px] font-extrabold uppercase text-amber-50/50 pr-8"
                    style={{ WebkitTextStroke: "2px rgba(255,255,255,0.6)" }}
                  >
                    {t.materials.marquee}
                  </h2>
                  <span className="text-[66px] sm:text-[96px] md:text-[120px] font-extrabold text-amber-50/30 pr-8 shrink-0">
                    .
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <p className="font-mono text-[13px] text-white/70 uppercase tracking-widest">
            {t.materials.subtitle}
          </p>
          <div className="mt-3 mb-8 h-px w-full bg-white/40" />

          {/* Search & filters */}
          <div className="relative z-20 space-y-4 border-b border-white/10 pb-4">
            <div>
              <div className="relative">
                <Search size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-accent" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.materials.searchPlaceholder}
                  aria-label={t.materials.searchPlaceholder}
                  className="h-11 w-full border rounded-2xl border-accent/25 pl-14 pr-12 font-mono text-sm text-white placeholder:text-white/55 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none sm:text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={t.materials.clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

            </div>

            <CategoryBar
              options={categoryOptions}
              courses={courses}
              active={activeCategory}
              onChange={setActiveCategory}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex w-full items-center justify-end gap-4 font-mono text-xs text-white/50 sm:text-sm lg:w-auto lg:justify-start">
                {!isLoading && !loadError && (
                  <span>
                    {t.materials.resultsCount}{" "}
                    <span className="font-semibold text-accent">{filteredCourses.length}</span> / {courses.length}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mr-2 inline-flex items-center gap-1.5 font-mono text-xs text-white/45 hover:text-accent/75 sm:text-sm"
                >
                  <RotateCcw size={13} />
                  {t.materials.resetFilters}
                </button>
              )}
              <FilterSelect
                label={t.materials.allYears}
                value={selectedYear}
                onChange={setSelectedYear}
                options={[["All", t.materials.allYears], ...yearOptions.map((y) => [y, y])]}
              />
              <FilterSelect
                label={t.materials.allLanguages}
                value={selectedLanguage}
                onChange={setSelectedLanguage}
                options={[
                  ["All", t.materials.allLanguages],
                  ["vi", t.materials.languageVi],
                  ["en", t.materials.languageEn],
                ]}
              />
              <FilterSelect
                icon={SlidersHorizontal}
                label={t.materials.sortDefault}
                value={sortBy}
                onChange={setSortBy}
                options={[
                  ["default", t.materials.sortDefault],
                  ["newest", t.materials.sortNewest],
                  ["pagesDesc", t.materials.sortPagesDesc],
                  ["titleDesc", t.materials.sortTitleDesc],
                ]}
              />
              <a
                href={fullMaterialsUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-3 inline-flex items-center gap-2 whitespace-nowrap border-l border-white/15 pl-4 font-mono text-xs text-accent hover:underline sm:text-sm"
              >
                {t.materials.viewFull}
                <ExternalLink size={14} />
              </a>
              </div>
            </div>
          </div>

          {/* Document shelf */}
          {isLoading && <p className="px-4 py-8 font-mono text-sm text-white/60">{t.materials.loading}</p>}
          {!isLoading && loadError && <p className="px-4 py-8 font-mono text-sm text-red-300">{loadError}</p>}
          {!isLoading && !loadError && filteredCourses.length === 0 && (
            <p className="px-4 py-10 font-mono text-sm text-white/60">
              {hasActiveFilters ? t.materials.noResults : t.materials.empty}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 pt-6 pb-24 md:grid-cols-2 2xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCoursesWithLabels.map((course) => (
                <CourseCard key={course.id} course={course} onOpen={handleOpen} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      {/* Document modal (desktop only) */}
      <DrivePreviewModal doc={activeDoc} onClose={() => setActiveDoc(null)} />

      <DesignCredit />
    </>
  );
};

export default CoursesPage;