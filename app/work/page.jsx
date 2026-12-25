"use client"
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import DateTime from "@/components/DateTime";
import BackToTop from "@/components/BackToTop";
import DesignCredit from "@/components/DesignCredit";
import Link from "next/link";
import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { X, ExternalLink } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";

import LearningSites from "@/components/LearningSites";

const moreProjects = "https://github.com/Harry1720?tab=repositories";

const WorkPage = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);
  const { t } = useI18n();
  const projects = t.workData.projects;

  useEffect(() => {
    document.title = `${t.page.titleProjects} | Harry's Portfolio`;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute("content", "Harry's Work & Projects");
    }
  }, [t.page.titleProjects]);

  useEffect(() => {
    if (!activeProject && !zoomedImage) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          setActiveProject(null);
        }
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [activeProject, zoomedImage]);

  return (
    <>
      <DateTime />
      <BackToTop />
      <motion.section
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 0.8, duration: 0.4, ease: "easeIn" },
        }}
        className="min-h-screen py-24"
      >
        <div className="container mx-auto w-full">
          <div className="relative overflow-hidden -mt-20">
            <motion.div
              className="flex whitespace-nowrap"
              animate={{ x: [0, -1920] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex items-center shrink-0">
                  <h2
                    className="text-[66px] sm:text-[96px] md:text-[120px] font-extrabold uppercase text-amber-50/50 select-none pr-8"
                    style={{ WebkitTextStroke: "2px rgba(255,255,255,0.6)" }}
                  >
                    {t.work.marquee}
                  </h2>
                  <span className="text-[66px] sm:text-[96px] md:text-[120px] font-extrabold uppercase text-amber-50/30 select-none pr-8 shrink-0">
                    .
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="space-y-3">
            <div className="relative z-30 flex flex-wrap items-center justify-between gap-4 pointer-events-auto">
              <p className="font-mono text-[13px] text-white/70 uppercase tracking-[0.1em]">
                {t.work.subtitle}
              </p>
              <a
                href={moreProjects}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-xs text-accent hover:underline sm:text-sm"
              >
                {t.work.viewAll}
                <ExternalLink size={14} />
              </a>
            </div>
            <div className="w-full h-[1px] bg-white/40 mb-10" />
          </div>

          <h2 className="mb-6 text-2xl font-bold text-white">
            {t.work.featuredTitle}
          </h2>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 clear-both">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className='group relative text-left rounded-2xl overflow-hidden min-h-[480px] sm:min-h-[520px] border border-accent/20 bg-linear-to-b from-accent/10 to-black/40'
              >
                <div className="relative h-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    loading={index < 4 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black via-black/70 to-transparent" />

                <div className="absolute left-3 right-3 bottom-2 z-10">
                  <p className="text-white/95 text-[120px] md:text-[136px] font-extrabold leading-[1.0] tracking-[-0.06em]">
                    {project.id}
                  </p>
                  <div className="-mt-2">
                    <h3 className="text-white text-[13px] font-semibold uppercase tracking-[0.06em]">
                      {project.title}
                    </h3>
                    {/* <p className="text-white text-[14px] leading-snug">{project.summary}</p> */}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <LearningSites />
        </div>
      </motion.section>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-70 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-[1400px] h-full max-h-[92vh] lg:h-[90vh] bg-[#0c0c0c]/80 rounded-3xl border border-white/10 shadow-2xl overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {/* Close Button */}
              <button
                type="button"
                className="absolute top-4 right-4 lg:top-6 lg:right-6 z-50 w-10 h-10 rounded-full border border-white/20 bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors backdrop-blur-md"
                onClick={() => setActiveProject(null)}
                aria-label={t.contact.closeProjectModal}
              >
                <X size={18} />
              </button>

              {/* Text Area (Bottom on Mobile, Left on Desktop) */}
              <div className="w-full lg:w-[45%] xl:w-[40%] p-6 sm:p-8 flex flex-col order-2 lg:order-1 lg:overflow-y-auto lg:h-full shrink-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="text-white lg:my-auto flex flex-col justify-center">
                  <h3 className="text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.1] mb-4">
                    {activeProject.title}
                  </h3>
                  <div className="flex items-center gap-6 mb-6">
                    <p className="text-[#40C4B8] text-[18px] sm:text-[20px] font-semibold">
                      {t.work.teamSize}: {activeProject.teamSize}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {activeProject.link !== "/" && (
                      <Link
                        className="btn btn-sm btn-accent gap-2 h-[46px]! px-6 transition-all hover:-translate-y-1 rounded-xl"
                        href={activeProject.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MdArrowOutward className="text-xl" />
                        <span>{t.work.liveProject}</span>
                      </Link>
                    )}

                    {activeProject.github && (
                      <Link
                        className="btn btn-sm btn-white gap-2 h-[46px]! px-6 transition-all hover:-translate-y-1 rounded-xl"
                        href={activeProject.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaGithub className="text-xl" />
                        <span>{t.work.github}</span>
                      </Link>
                    )}
                  </div>

                  <p className="text-[16px] sm:text-[18px] text-white/80 leading-relaxed mb-8 text-justify">
                    {activeProject.description}
                  </p>

                  <p className="text-[#40C4B8] text-[18px] font-semibold mb-4">{t.work.techStack}</p>
                  <ul className="flex flex-wrap gap-2 sm:gap-3 lg:mb-0 mb-6">
                    {activeProject.tech.map((item) => (
                      <li
                        key={item}
                        className="h-9 sm:h-10 px-4 sm:px-5 rounded-xl border border-white/10 bg-white/5 text-white/90 text-[14px] sm:text-[15px] flex items-center transition-all hover:bg-white/10"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bento Grid Area (Top on Mobile, Right on Desktop) */}
              <div className="w-full lg:w-[55%] xl:w-[60%] p-4 sm:p-6 lg:pl-0 order-1 lg:order-2 shrink-0 bg-black/40 lg:bg-transparent lg:flex-1 flex flex-col lg:min-h-0">
                <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6 w-full lg:flex-1 lg:min-h-0">
                  {/* Hero Image - large */}
                  <div 
                    className="relative w-full aspect-[16/10] sm:aspect-[21/9] lg:aspect-auto lg:flex-[1.8] lg:min-h-0 rounded-2xl sm:rounded-3xl overflow-hidden group border border-white/5 bg-white/5 shadow-lg shrink-0 cursor-pointer"
                    onClick={() => setZoomedImage(activeProject.images?.[0] || activeProject.image)}
                  >
                    <Image
                      src={activeProject.images?.[0] || activeProject.image}
                      alt={`${activeProject.title} - Main`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      priority
                    />
                  </div>
                  
                  {/* Feature Images Row */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:flex-1 lg:h-0 shrink-0 lg:min-h-0">
                    {/* Feature Image 1 - small */}
                    <div 
                      className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl sm:rounded-3xl overflow-hidden group border border-white/5 bg-white/5 shadow-lg cursor-pointer"
                      onClick={() => setZoomedImage(activeProject.images?.[1] || activeProject.image)}
                    >
                      <Image
                        src={activeProject.images?.[1] || activeProject.image}
                        alt={`${activeProject.title} - Feature 1`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(min-width: 1024px) 30vw, 50vw"
                      />
                    </div>
                    
                    {/* Feature Image 2 - small */}
                    <div 
                      className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl sm:rounded-3xl overflow-hidden group border border-white/5 bg-white/5 shadow-lg cursor-pointer"
                      onClick={() => setZoomedImage(activeProject.images?.[2] || activeProject.image)}
                    >
                      <Image
                        src={activeProject.images?.[2] || activeProject.image}
                        alt={`${activeProject.title} - Feature 2`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(min-width: 1024px) 30vw, 50vw"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <DesignCredit />

      {/* Zoomed Image Lightbox */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setZoomedImage(null)}
          >
            <button
              type="button"
              className="absolute top-4 right-4 lg:top-8 lg:right-8 z-[110] w-12 h-12 rounded-full border border-white/20 bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors backdrop-blur-md"
              onClick={() => setZoomedImage(null)}
              aria-label="Close zoomed image"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full h-full max-w-7xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={zoomedImage}
                alt="Zoomed project view"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WorkPage