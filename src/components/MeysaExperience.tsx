"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Star,
  X,
} from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";
import { MEYSA_INFO, MEYSA_SERVICES, MeysaServiceId } from "@/data/meysa";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "./StudioWidgets";
import { RichSections } from "./RichSections";

const CHAPTERS = [
  { id: "ch1", label: "Salon", targetProgress: 0.02 },
  { id: "ch2", label: "Standar", targetProgress: 0.28 },
  { id: "ch3", label: "Pengalaman", targetProgress: 0.50 },
  { id: "ch4", label: "Detail", targetProgress: 0.72 },
  { id: "ch5", label: "Reservasi", targetProgress: 0.94 },
] as const;

export function MeysaExperience() {
  const [serviceId, setServiceId] = useState<MeysaServiceId>("hair");
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(MEYSA_SERVICES[0].hotspots[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(MEYSA_SERVICES[0].options[0].id);
  const [preferredDay, setPreferredDay] = useState("Weekday (Senin – Jumat)");
  const [preferredTime, setPreferredTime] = useState("Siang (13:00 – 16:00)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseRx: 0, baseRy: 0 });

  const runwayRef = useRef<HTMLDivElement>(null);
  const warmWashRef = useRef<HTMLDivElement>(null);
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2LeftRef = useRef<HTMLDivElement>(null);
  const ch2RightRef = useRef<HTMLDListElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  const service = useMemo(
    () => MEYSA_SERVICES.find((s) => s.id === serviceId) ?? MEYSA_SERVICES[0],
    [serviceId]
  );

  const handleSelectService = (nextId: MeysaServiceId) => {
    setServiceId(nextId);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--meysa-accent", service.accent);
    root.style.setProperty("--meysa-accent-soft", service.accentSoft);
    setSelectedOptionId(service.options[0].id);
    setSelectedHotspotId(service.hotspots[0].id);
    setTilt({ rx: 0, ry: 0 });

    if (centerpieceRef.current) {
      gsap.fromTo(
        centerpieceRef.current,
        { scale: 0.94, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [service]);

  // Unified Mobile + Desktop 5-Chapter Pinned Scroll Animation
  useEffect(() => {
    registerGsap();
    const runway = runwayRef.current;
    const centerpiece = centerpieceRef.current;
    if (!runway || !centerpiece) return;

    const mm = gsap.matchMedia();

    // Desktop (>=1025px)
    mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 50, yPercent: 0, scale: 1.0, rotateZ: 0 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0,
        y: 34,
        pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });
      gsap.set(railRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.17) setActiveChapter(0);
            else if (p < 0.40) setActiveChapter(1);
            else if (p < 0.62) setActiveChapter(2);
            else if (p < 0.83) setActiveChapter(3);
            else setActiveChapter(4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.12, ease: "power2.in" }, 0.06)
        .to(railRef.current, { opacity: 1, duration: 0.08 }, 0.10)
        .to(centerpiece, { xPercent: 0, scale: 0.88, rotateZ: -1.2, duration: 0.16, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { xPercent: 46, scale: 1.07, rotateZ: 1.4, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.3, duration: 0.10 }, 0.58)
        .to(centerpiece, { xPercent: 32, scale: 1.0, rotateZ: 0, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { xPercent: -50, scale: 0.92, rotateZ: -1, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current, railRef.current], { clearProps: "all" });
      };
    });

    // Mobile & Tablet (<1025px): smooth pinned 5-chapter vertical/scale choreography
    mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 0, yPercent: 46, scale: 0.72, rotateZ: 0, opacity: 0.95 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0,
        y: 26,
        pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.17) setActiveChapter(0);
            else if (p < 0.40) setActiveChapter(1);
            else if (p < 0.62) setActiveChapter(2);
            else if (p < 0.83) setActiveChapter(3);
            else setActiveChapter(4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -22, pointerEvents: "none", duration: 0.11, ease: "power2.in" }, 0.06)
        .to(centerpiece, { yPercent: -2, scale: 0.74, rotateZ: -2, duration: 0.15, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { yPercent: 4, scale: 0.96, rotateZ: 2, opacity: 0.42, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.25, duration: 0.10 }, 0.58)
        .to(centerpiece, { yPercent: -4, scale: 0.80, rotateZ: 0, opacity: 1, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { yPercent: -34, scale: 0.64, opacity: 0.35, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  const activeHotspot =
    service.hotspots.find((h) => h.id === selectedHotspotId) ?? service.hotspots[0];
  const selectedOption =
    service.options.find((o) => o.id === selectedOptionId) ?? service.options[0];

  const whatsappBookingUrl = useMemo(() => {
    const msg = `Halo Meysa Salon Cikarang, saya ingin reservasi slot ${service.name} — ${selectedOption.label} (${selectedOption.duration}) agar tidak antre. Jadwal pilihan: ${preferredDay}, ${preferredTime}.`;
    return `${MEYSA_INFO.whatsappHref}?text=${encodeURIComponent(msg)}`;
  }, [service.name, selectedOption, preferredDay, preferredTime]);

  const jumpToChapter = (targetProgress: number) => {
    setMobileMenuOpen(false);
    const runway = runwayRef.current;
    if (!runway) return;
    const top = runway.offsetTop;
    const dist = runway.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + dist * targetProgress, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nudgeTurn = (deltaY: number) => {
    setTilt((prev) => ({
      rx: prev.rx,
      ry: Math.max(-20, Math.min(20, prev.ry + deltaY)),
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseRx: tilt.rx,
      baseRy: tilt.ry,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setTilt({
      rx: Math.max(-12, Math.min(12, dragRef.current.baseRx - dy * 0.12)),
      ry: Math.max(-20, Math.min(20, dragRef.current.baseRy + dx * 0.16)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="relative min-h-screen">
      {/* FLOATING HEADER */}
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={MEYSA_INFO.shortName}
        locationBadge="Mekarmukti · 3.154 Reviews"
        accent={service.accent}
        modes={MEYSA_SERVICES.map((s) => ({ id: s.id, label: s.shortName, accent: s.accent }))}
        activeModeId={service.id}
        onSelectMode={(id) => handleSelectService(id as MeysaServiceId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? "Booking Tanpa Antre" : "Skip-Queue Book"}
        onCtaClick={() => jumpToChapter(0.94)}
      />

      {/* ================================================================= */}
      {/* UNIFIED MOBILE + DESKTOP 5-CHAPTER PINNED SCROLL STAGE            */}
      {/* ================================================================= */}
      <div id="top" ref={runwayRef} className="relative h-[460vh] lg:h-[520vh]">
        <div className="meysa-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={warmWashRef}
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(60% 75% at 64% 48%, ${service.accentSoft} 0%, transparent 72%)`,
            }}
          />

          {/* RIGHT VERTICAL CHAPTER RAIL */}
          <aside
            ref={railRef}
            aria-label="Chapters"
            className="absolute right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
          >
            {CHAPTERS.map((ch, idx) => {
              const on = idx === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(ch.targetProgress)}
                  className="group flex h-7 items-center justify-end gap-3 cursor-pointer"
                >
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                      on
                        ? "opacity-100 translate-x-0 font-semibold text-forest"
                        : "opacity-0 translate-x-1.5 text-forest-soft group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <i
                    className={`block h-2 w-2 rounded-full transition-all ${
                      on ? "scale-150 meysa-accent-bg" : "bg-forest/25 group-hover:bg-forest/55"
                    }`}
                  />
                </button>
              );
            })}
          </aside>

          {/* GLIDING EDITORIAL VISUAL CENTERPIECE */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={centerpieceRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="pointer-events-auto relative w-[min(68vw,280px)] select-none cursor-grab active:cursor-grabbing lg:w-[min(30vw,410px)]"
              style={{ perspective: "1200px" }}
            >
              <div
                className="relative overflow-hidden rounded-[30px] border border-forest/12 bg-linen shadow-[0_32px_80px_-20px_rgba(28,33,30,0.24)] transition-transform duration-150 ease-out"
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {service.hotspots.map((spot) => {
                  const isSelected = spot.id === activeHotspot.id;
                  const showHs = activeChapter === 3;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      data-active={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHotspotId(spot.id);
                      }}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                        opacity: showHs ? 1 : 0,
                        visibility: showHs ? "visible" : "hidden",
                      }}
                      className="meysa-hs cursor-pointer"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: isSelected ? "#FDFBF7" : service.accent }}
                      />
                      <span>{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CHAPTER 1: HERO */}
          <div
            ref={ch1Ref}
            className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-[clamp(112px,15vh,168px)] lg:w-[min(45vw,640px)]"
          >
            <div className="mb-3 inline-flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-forest-soft sm:text-[11px] lg:mb-4">
              <span className="inline-flex items-center gap-1 font-semibold meysa-accent-text">
                <Star className="h-3.5 w-3.5 fill-current" />
                {MEYSA_INFO.rating} ({MEYSA_INFO.reviews} Google Reviews)
              </span>
              <span>·</span>
              <span>Mekarmukti, Cikarang Utara</span>
            </div>

            <h1 className="font-serif text-[clamp(36px,9.5vw,86px)] font-bold leading-[0.94] tracking-[-0.03em] text-forest lg:text-[clamp(50px,5.4vw,84px)]">
              {service.name}
              <span className="mt-1 block font-medium italic meysa-accent-text">
                {service.tagline}
              </span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-forest-soft sm:text-base lg:mt-5">
              {service.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2 lg:mt-6">
              {MEYSA_SERVICES.map((s) => {
                const active = s.id === service.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectService(s.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:py-2 cursor-pointer ${
                      active
                        ? "border-transparent text-linen"
                        : "border-forest/15 bg-linen/80 text-forest hover:border-forest/45"
                    }`}
                    style={active ? { backgroundColor: s.accent } : undefined}
                  >
                    {s.shortName}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-4 lg:mt-7">
              <button
                type="button"
                onClick={() => jumpToChapter(0.28)}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-linen meysa-accent-bg transition-opacity hover:opacity-90 sm:px-6 sm:py-3.5 sm:text-sm cursor-pointer"
              >
                <span>Lihat Detail {service.name}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-forest-soft sm:inline">
                Scroll ↓
              </span>
            </div>
          </div>

          {/* CHAPTER 2: 3-COLUMN SYMMETRY SPECS */}
          <div
            ref={ch2LeftRef}
            className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:w-[min(29vw,430px)] lg:-translate-y-1/2"
          >
            <p className="meysa-eyebrow">02 · Standar Meysa Salon</p>
            <h2 className="mt-2 font-serif text-[clamp(28px,7.5vw,60px)] font-bold leading-[0.96] text-forest lg:mt-3 lg:text-[clamp(38px,4vw,62px)]">
              Favorit 3.154+ pelanggan di Cikarang.
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-forest-soft lg:block">{service.note}</p>
          </div>

          <dl
            ref={ch2RightRef}
            className="absolute inset-x-5 bottom-5 z-30 m-0 grid grid-cols-2 gap-x-5 rounded-2xl bg-linen/90 p-4 backdrop-blur-md lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:block lg:w-[min(21vw,310px)] lg:-translate-y-1/2 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            {service.specs.map((sp, i) => (
              <div
                key={sp.k}
                className={`border-t border-forest/15 py-2.5 lg:py-4 ${
                  i === service.specs.length - 1 ? "lg:border-b" : ""
                }`}
              >
                <dt className="meysa-spec-dt">{sp.k}</dt>
                <dd className="meysa-spec-dd">{sp.v}</dd>
              </div>
            ))}
          </dl>

          {/* CHAPTER 3: EXPERIENCE */}
          <div
            ref={ch3Ref}
            className="absolute inset-x-5 top-20 bottom-6 z-30 flex flex-col justify-between lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(38vw,560px)] lg:-translate-y-1/2"
          >
            <div>
              <p className="meysa-eyebrow">03 · Kenyamanan Salon</p>
              <h2 className="mt-2 font-serif text-[clamp(34px,8.5vw,74px)] font-bold leading-[0.95] text-forest lg:mt-3 lg:text-[clamp(42px,4.5vw,74px)]">
                <span className="italic meysa-accent-text">{service.sensoryHeadline[0]}</span>{" "}
                <span>{service.sensoryHeadline[1]}</span>
              </h2>
            </div>
            <div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-forest sm:text-base lg:text-forest-soft">
                {service.sensoryLine}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 lg:mt-6 lg:gap-2.5">
                {service.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-linen/85 px-3.5 py-2 text-xs font-semibold text-forest"
                  >
                    <span className="h-2.5 w-2.5 rounded-full meysa-accent-bg" />
                    <span>{h.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CHAPTER 4: LOOK CLOSER */}
          <div
            ref={ch4Ref}
            className="absolute inset-x-5 top-20 bottom-5 z-30 flex flex-col justify-between pointer-events-none lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(31vw,440px)] lg:-translate-y-1/2 lg:pointer-events-auto"
          >
            <div>
              <p className="meysa-eyebrow">04 · Detail Kualitas</p>
              <h2 className="mt-2 font-serif text-[clamp(32px,8vw,66px)] font-bold leading-[0.95] text-forest lg:mt-3 lg:text-[clamp(40px,4.2vw,66px)]">
                Teliti di setiap sentuhan.
              </h2>
              <p className="mt-3 hidden text-sm leading-relaxed text-forest-soft lg:block">
                Geser foto untuk melihat sudut detail atau klik titik putih pada visual untuk
                melihat standar pengerjaan Meysa Salon.
              </p>
            </div>

            <div className="pointer-events-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-linen/90 p-1.5 shadow-sm lg:mt-5">
                <button
                  type="button"
                  aria-label="Putar kiri"
                  onClick={() => nudgeTurn(-10)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-forest text-linen lg:h-9 lg:w-9 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-2.5 text-xs font-semibold text-forest">Geser atau ketuk</span>
                <button
                  type="button"
                  aria-label="Putar kanan"
                  onClick={() => nudgeTurn(10)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-forest text-linen lg:h-9 lg:w-9 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 rounded-2xl border border-forest/12 bg-linen/95 p-4 lg:mt-5 lg:p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] meysa-accent-text">
                  Detail Terpilih
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-bold text-forest lg:mt-1 lg:text-2xl">
                  {activeHotspot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-forest-soft lg:text-sm">
                  {activeHotspot.detail}
                </p>
              </div>
            </div>
          </div>

          {/* CHAPTER 5: QUEUE-SKIP WHATSAPP RESERVATION */}
          <div
            ref={ch5Ref}
            className="absolute inset-x-4 bottom-4 z-30 lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:w-[min(42vw,520px)] lg:-translate-y-1/2"
          >
            <div className="rounded-3xl border border-forest/12 bg-linen/95 p-5 shadow-[0_24px_60px_-20px_rgba(28,33,30,0.18)] lg:p-7">
              <p className="meysa-eyebrow">05 · Reservasi Slot</p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-forest lg:text-4xl">
                Booking {service.name}
              </h2>
              <p className="mt-1 text-xs text-forest-soft">{service.note}</p>

              <div className="mt-4 space-y-2 lg:mt-5">
                {service.options.map((opt) => {
                  const active = opt.id === selectedOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all lg:px-4 lg:py-3 cursor-pointer ${
                        active
                          ? "border-forest bg-stone-warm"
                          : "border-forest/12 bg-linen hover:border-forest/35"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-forest">{opt.label}</div>
                        <div className="text-xs text-forest-soft">{opt.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-forest-soft">{opt.duration}</span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active ? "border-transparent text-linen meysa-accent-bg" : "border-forest/25"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 lg:mt-4">
                <select
                  aria-label="Hari pilihan"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="w-full rounded-xl border border-forest/15 bg-stone-warm px-3 py-2 text-xs font-semibold text-forest"
                >
                  <option>Weekday (Senin – Jumat)</option>
                  <option>Weekend (Sabtu – Minggu)</option>
                  <option>Hari Ini / Terdekat</option>
                </select>
                <select
                  aria-label="Waktu pilihan"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-forest/15 bg-stone-warm px-3 py-2 text-xs font-semibold text-forest"
                >
                  <option>Pagi (10:00 – 12:00)</option>
                  <option>Siang (13:00 – 16:00)</option>
                  <option>Sore / Malam (16:00 – 20:00)</option>
                </select>
              </div>

              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-linen meysa-accent-bg transition-opacity hover:opacity-90 lg:mt-5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Booking WhatsApp ({MEYSA_INFO.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ALL 4 SALON DIVISIONS */}
      <section id="services" className="border-t border-forest/12 bg-linen py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="meysa-eyebrow">Menu Lengkap Meysa Salon</p>
              <h2 className="mt-2 font-serif text-4xl font-bold text-forest sm:text-5xl">
                Hair, Facial, Body Spa &amp; Makeup di satu alamat.
              </h2>
            </div>
            <p className="max-w-md text-sm text-forest-soft">
              Pilih divisi layanan di bawah untuk melihat detail teknik, estimasi waktu, dan
              reservasi slot tanpa antre.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MEYSA_SERVICES.map((s) => {
              const current = s.id === service.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setServiceId(s.id);
                    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                    current ? "border-forest bg-stone-warm" : "border-forest/12 bg-linen hover:border-forest/45"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-sand-soft">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <span
                        className="mb-3 block h-1.5 w-10 rounded-full"
                        style={{ backgroundColor: s.accent }}
                      />
                      <h3 className="font-serif text-2xl font-bold text-forest">{s.name}</h3>
                      <p className="mt-1 text-sm text-forest-soft">{s.tagline}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-forest/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-forest">
                      <span>{s.specs[1].v}</span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        Pilih <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <RichSections
        accent={service.accent}
        businessName={MEYSA_INFO.name}
        ratingLabel="4.9 ★ dari 3.154 ulasan Google Maps di Mekarmukti, Cikarang Utara"
        trustHighlights={[
          { value: "3,154", label: "Ulasan Pelanggan (Rating 4.9 ★)" },
          { value: "10–21", label: "Buka Setiap Hari 10:00 – 21:00 WIB" },
          { value: "4 Divisi", label: "Hair · Facial · Massage · Nails/MUA" },
        ]}
        menuCategories={["Hair", "Facial", "Massage", "Nails & MUA"]}
        menuItems={[
          { category: "Hair", name: "Haircut + Wash & Blow Styling", duration: "60 Min", desc: "Potongan teliti oleh stylist berpengalaman sesuai tren dan bentuk wajah.", tag: "Populer" },
          { category: "Hair", name: "Hair Coloring & Keratin Smoothing", duration: "150–180 Min", desc: "Pewarnaan merata atau smoothing lembut menggunakan produk salon berkualitas." },
          { category: "Hair", name: "Creambath & Hair Mask Relaksasi", duration: "75 Min", desc: "Nutrisi rambut lengkap dengan pijat bahu dan kepala yang menenangkan." },
          { category: "Facial", name: "Deep Cleanse & Brightening Facial", duration: "60–90 Min", desc: "Pembersihan pori higienis, pijat wajah, dan masker penenang." },
          { category: "Massage", name: "Full Body Massage & Lulur Spa", duration: "60–120 Min", desc: "Pijat relaksasi di ruang tenang tanpa kebisingan untuk memulihkan badan pegal.", tag: "Favorit" },
          { category: "Nails & MUA", name: "Mani-Pedi & Event Makeup / Hairdo", duration: "75–120 Min", desc: "Perawatan kuku dan riasan wisuda/lamaran yang halus tahan seharian." },
        ]}
        steps={[
          { num: "01", title: "Reservasi Slot WhatsApp", desc: "Hubungi +62 857-7382-6703 (disarankan H-1 khusus akhir pekan agar bebas antre)." },
          { num: "02", title: "Konsultasi Layanan", desc: "Tim stylist & terapis cekatan menanyakan preferensi gaya atau tekanan pijat Anda." },
          { num: "03", title: "Perawatan Menyeluruh", desc: "Nikmati layanan head-to-toe di Jl. Kedasih Raya No. 110, Mekarmukti, Cikarang Utara." },
        ]}
        faqs={[
          { q: "Apakah Meysa Salon ramai saat weekend?", a: "Ya, akhir pekan biasanya padat. Kami sangat menyarankan reservasi slot lebih dulu via WhatsApp +62 857-7382-6703." },
          { q: "Jam berapa Meysa Salon buka setiap hari?", a: "Buka setiap hari pukul 10:00 hingga 21:00 WIB." },
          { q: "Layanan apa saja yang tersedia?", a: "Lengkap mulai dari Haircut, Coloring, Smoothing, Creambath, Facial, Body Massage/Lulur, Manicure-Pedicure, hingga Makeup." },
        ]}
        onQuickBook={() => jumpToChapter(0.94)}
      />

      {/* LOCATION & EMBEDDED GOOGLE MAPS (Mekarmukti, Cikarang Utara) */}
      <section id="location" className="meysa-accent-bg py-24 text-linen">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-linen/75">
              Mekarmukti · Cikarang Baru
            </p>
            <h2 className="font-serif text-4xl font-bold leading-[0.98] sm:text-5xl">
              4.9 ★ dari 3.154 ulasan pelanggan Cikarang.
            </h2>
            <p className="text-base leading-relaxed text-linen/90">
              Berlokasi strategis di Jl. Kedasih Raya No. 110, Mekarmukti, Cikarang Utara. Karena
              tingginya antusiasme pelanggan terutama di akhir pekan, reservasi slot terlebih dahulu
              via WhatsApp sangat disarankan.
            </p>

            <div className="space-y-2 border-y border-linen/25 py-5 font-mono text-xs text-linen/85">
              <p>{MEYSA_INFO.address}</p>
              <p className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                <span>{MEYSA_INFO.hours}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-linen px-6 py-3.5 text-sm font-semibold text-forest transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {MEYSA_INFO.whatsappDisplay}</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Meysa+Salon+Jl+Kedasih+Raya+No+110+Mekarmukti+Cikarang+Utara"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-linen/40 px-5 py-3.5 text-sm font-semibold text-linen hover:border-linen"
              >
                <MapPin className="h-4 w-4" />
                <span>Buka Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-linen/25 bg-charcoal">
              <iframe
                title="Peta Lokasi Meysa Salon Cikarang — Jl. Kedasih Raya No. 110, Mekarmukti"
                src="https://maps.google.com/maps?q=Meysa+Salon+Jl+Kedasih+Raya+No+110+Mekarmukti+Cikarang+Utara&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={MEYSA_INFO.shortName}
        fullName={MEYSA_INFO.name}
        tagline="Full-Service Hair Studio, Facial, Body Spa, Nails & Makeup favorit di Mekarmukti, Cikarang Utara."
        address={MEYSA_INFO.address}
        hours={MEYSA_INFO.hours}
        ratingBadge={`${MEYSA_INFO.rating} ★ · ${MEYSA_INFO.reviews} Google Reviews`}
        accent={service.accent}
        modes={MEYSA_SERVICES.map((s) => ({ id: s.id, name: s.name, badge: s.specs[1].v }))}
        onSelectMode={(id) => handleSelectService(id as MeysaServiceId)}
        primaryCtaLabel={lang === "id" ? "Booking Tanpa Antre" : "Skip-Queue Booking"}
        primaryCtaHref={whatsappBookingUrl}
        mapsHref="https://www.google.com/maps/search/?api=1&query=Meysa+Salon+Cikarang+Mekarmukti"
        contactLabel={`WhatsApp ${MEYSA_INFO.whatsappDisplay}`}
        lang={lang}
      />

      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH DIVISI MEYSA SALON" : "CHOOSE SALON DIVISION"}
        activeId={service.id}
        onSelect={(id) => handleSelectService(id as MeysaServiceId)}
        items={MEYSA_SERVICES.map((s) => ({
          id: s.id,
          name: s.name,
          subtitle: s.tagline,
          badge: s.specs[1].v,
          image: s.image,
          accent: s.accent,
        }))}
      />

      <DummyChatbot
        lang={lang}
        config={{
          studioName: MEYSA_INFO.name,
          location: MEYSA_INFO.locationShort,
          hours: MEYSA_INFO.hours,
          whatsappDisplay: MEYSA_INFO.whatsappDisplay,
          whatsappHref: MEYSA_INFO.whatsappHref,
          accent: service.accent,
          quickPrompts: [
            { id: "Tips biar tidak antre", en: "How to skip weekend queue" },
            { id: "Lokasi & jam buka", en: "Location & hours" },
            { id: "Daftar layanan", en: "List of services" },
          ],
          replyBuilder: (q, l) => {
            const s = q.toLowerCase();
            if (s.includes("antre") || s.includes("queue") || s.includes("book") || s.includes("slot")) {
              return l === "id"
                ? `Karena Meysa Salon ramai terutama di akhir pekan, silakan booking slot H-1 via WhatsApp ${MEYSA_INFO.whatsappDisplay} agar langsung dilayani.`
                : `Weekends get busy at Meysa Salon — reserve your slot in advance via WhatsApp at ${MEYSA_INFO.whatsappDisplay} to skip the queue.`;
            }
            if (s.includes("lokasi") || s.includes("alamat") || s.includes("location") || s.includes("jam")) {
              return l === "id"
                ? `Alamat kami di ${MEYSA_INFO.address}. Buka ${MEYSA_INFO.hours}.`
                : `We are located at ${MEYSA_INFO.address}. Open ${MEYSA_INFO.hours}.`;
            }
            return l === "id"
              ? `Meysa Salon (4.9★ dari 3.154 ulasan) melayani Haircut/Coloring/Smoothing, Facial, Body Massage & Spa, serta Nails & Makeup di Mekarmukti, Cikarang Utara.`
              : `Meysa Salon (4.9★ across 3,154 reviews) offers Haircut/Color/Smoothing, Facial, Body Massage & Spa, plus Nails & Makeup in Mekarmukti, Cikarang Utara.`;
          },
        }}
      />
    </div>
  );
}
