"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    src: "/gallery-laser.png",
    category: "Depilación Láser",
    title: "Alma Soprano & Candela",
    desc: "Tecnología de vanguardia para una piel tersa y libre de vello.",
  },
  {
    src: "/gallery-nails.png",
    category: "Nail Studio",
    title: "French & Detalle Dorado",
    desc: "Diseños sofisticados y esculpidos con acabados impecables.",
  },
  {
    src: "/gallery-makeup1.png",
    category: "Maquillaje",
    title: "Social Glam",
    desc: "Estilo radiante y personalizado para tus mejores eventos.",
  },
  {
    src: "/gallery-makeup2.png",
    category: "Maquillaje Nupcial",
    title: "Novias & Editorial",
    desc: "Técnicas profesionales para un acabado de alta duración.",
  },
];

export function GalleryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const checkScrollLimits = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - 5
    );
  };

  // Listen to manual scrolling to update button states
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScrollLimits, { passive: true });
      checkScrollLimits();
    }
    return () => {
      if (el) {
        el.removeEventListener("scroll", checkScrollLimits);
      }
    };
  }, []);

  // Autoplay effect with pause-on-hover capability
  useEffect(() => {
    if (isPaused) return;

    const el = scrollRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 15;
      if (isAtEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 290, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const offset = direction === "left" ? -290 : 290;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      {/* Navigation Buttons (Only visible if scrolling is possible) */}
      <div className="absolute -top-12 right-0 flex gap-2">
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-charcoal transition-all",
            canScrollLeft
              ? "opacity-100 hover:border-gold/50 active:scale-95"
              : "opacity-40 cursor-not-allowed"
          )}
          aria-label="Anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-charcoal transition-all",
            canScrollRight
              ? "opacity-100 hover:border-gold/50 active:scale-95"
              : "opacity-40 cursor-not-allowed"
          )}
          aria-label="Siguiente"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Horizontal Scroll Area */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="scrollbar-none flex w-full gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory px-1 pb-4"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="w-[270px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:shadow-md"
          >
            {/* Image Box */}
            <div className="relative aspect-[3/4] w-full bg-stone-100">
              <Image
                src={slide.src}
                alt={slide.title}
                fill
                sizes="270px"
                className="object-cover object-center"
                priority={index === 0}
              />
              {/* Subtle top/bottom shadow gradients for premium visual feel */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              
              {/* Category Badge top-left */}
              <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-gold backdrop-blur-sm">
                <Sparkles className="h-2.5 w-2.5" />
                {slide.category}
              </div>
            </div>

            {/* Content Box */}
            <div className="p-4">
              <h3 className="font-display text-base font-bold text-charcoal leading-tight">
                {slide.title}
              </h3>
              <p className="mt-1.5 text-xs text-muted leading-relaxed">
                {slide.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
