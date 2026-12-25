"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, FolderGit2, BookOpen, Mail, User, Terminal } from "lucide-react";
import DateTime from "@/components/DateTime";
import DesignCredit from "@/components/DesignCredit";
import { useI18n } from "@/components/LanguageProvider";

const NotFoundPage = () => {
  const { t } = useI18n();
  const pathname = usePathname() || "/unknown";

  useEffect(() => {
    document.title = `${t.notFound.title} | Harry's Portfolio`;
  }, [t.notFound.title]);

  const quickRoutes = [
    { href: "/about", label: t.nav.about, icon: User },
    { href: "/work", label: t.nav.projects, icon: FolderGit2 },
    { href: "/materials", label: t.nav.materials, icon: BookOpen },
    { href: "/contact", label: t.nav.contact, icon: Mail },
  ];

  return (
    <>
      <DateTime />

      <section className="relative flex min-h-[calc(100vh-10rem)] items-center justify-center overflow-hidden py-12">
        {/* Subtle cyber grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(64,196,184,0.45) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[110px]"
        />

        <div className="container relative z-10 mx-auto max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left column: Giant 404 + copy + CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-6 lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <Compass size={14} className="animate-spin" style={{ animationDuration: "8s" }} />
                <span>{t.notFound.badge}</span>
              </div>

              {/* Layered 404 display */}
              <div className="relative select-none py-1">
                <motion.span
                  aria-hidden="true"
                  animate={{ x: [0, 3, -2, 0], opacity: [0.35, 0.55, 0.35] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="block font-mono text-[88px] font-black leading-none tracking-tighter text-transparent sm:text-[120px] xl:text-[140px]"
                  style={{ WebkitTextStroke: "2px rgba(64, 196, 184, 0.45)" }}
                >
                  404
                </motion.span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1.5 top-0 block font-mono text-[88px] font-black leading-none tracking-tighter text-white/90 sm:text-[120px] xl:text-[140px]"
                >
                  4<span className="text-accent">0</span>4
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="h2 text-white">{t.notFound.heading}</h1>
                <p className="max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
                  {t.notFound.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-sm font-bold text-primary shadow-[0_0_25px_rgba(64,196,184,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover"
                >
                  <ArrowLeft size={16} />
                  <span>{t.notFound.backHome}</span>
                </Link>
              </div>
            </motion.div>

            {/* Right column: Terminal diagnostic card + Quick routes */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
              className="space-y-5 lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-secondary/75 shadow-2xl backdrop-blur-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-accent/10 pointer-events-none" />

                {/* Terminal title bar */}
                <div className="relative flex items-center border-b border-white/10 bg-black/30 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500 shadow-sm shadow-red-500/40" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400 shadow-sm shadow-yellow-400/40" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/40" />
                  </div>
                  <div className="flex-1 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-white/45 sm:text-xs">
                    {t.notFound.terminalTitle}
                  </div>
                </div>

                {/* Terminal body */}
                <div className="relative space-y-4 p-6 font-mono text-xs sm:p-7 sm:text-sm">
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-2 text-white/85">
                      <span className="text-accent">$</span>
                      <span>cd {pathname}</span>
                    </p>
                    <p className="text-rose-300/90">{t.notFound.errorLine}</p>
                  </div>

                  <div className="h-px w-full bg-white/10" />

                  <div className="space-y-1.5 text-gray-300">
                    <p>
                      <span className="text-teal-300">const</span>{" "}
                      <span className="text-sky-300">route_diagnostic</span>{" "}
                      <span className="text-white/70">=</span>{" "}
                      <span className="text-white/85">{"{"}</span>
                    </p>
                    <div className="space-y-1.5 pl-5">
                      <p className="break-all">
                        <span className="text-sky-300">&quot;path&quot;</span>
                        <span className="text-white/60">: </span>
                        <span className="text-amber-200">&quot;{pathname}&quot;</span>
                        <span className="text-white/50">,</span>
                      </p>
                      <p>
                        <span className="text-sky-300">&quot;{t.notFound.statusLabel}&quot;</span>
                        <span className="text-white/60">: </span>
                        <span className="text-rose-300">&quot;{t.notFound.statusValue}&quot;</span>
                        <span className="text-white/50">,</span>
                      </p>
                      <p>
                        <span className="text-sky-300">&quot;{t.notFound.suggestionLabel}&quot;</span>
                        <span className="text-white/60">: </span>
                        <span className="text-amber-200">&quot;{t.notFound.suggestionValue}&quot;</span>
                      </p>
                    </div>
                    <p className="text-white/85">{"}"}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-white/45">
                    <Terminal size={13} className="text-accent" />
                    <span className="animate-pulse">_</span>
                  </div>
                </div>
              </div>

              {/* Quick route navigation */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
                  {t.notFound.quickLinksLabel}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {quickRoutes.map((route) => {
                    const Icon = route.icon;
                    return (
                      <Link
                        key={route.href}
                        href={route.href}
                        className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 font-mono text-xs text-white/75 transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent sm:text-sm"
                      >
                        <Icon size={15} className="shrink-0 text-accent/70 transition-colors group-hover:text-accent" />
                        <span className="truncate">{route.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <DesignCredit />
    </>
  );
};

export default NotFoundPage;
