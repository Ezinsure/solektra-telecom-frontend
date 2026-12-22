"use client";

import { useEffect, useRef } from "react";
import { categories } from "./plans";
import { CategoryKey } from "../types";
import Image from "next/image";
import TeamImg from "../../../public/assets/images/teamImg.jpeg";

interface TopBarProps {
  activeCat: CategoryKey;
  activeSub: string;
  onSelect: (cat: CategoryKey, sub: string) => void;
}

const icons: Record<string, React.ReactElement> = {
  wifi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
    </svg>
  ),
  router: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12H3m18 0h-2M12 5V3m0 18v-2m-7-7a7 7 0 1114 0 7 7 0 01-14 0zm7-3v3m0 0l2 2m-2-2l-2 2" />
    </svg>
  ),
  "topology-star-3": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  "device-mobile": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
};


const hideScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const PlansTopBar = ({ activeCat, activeSub, onSelect }: TopBarProps) => {
  const barRef = useRef<HTMLElement>(null);
  const activeCategory = categories.find((c) => c.key === activeCat);

  useEffect(() => {
    barRef.current
      ?.querySelectorAll<HTMLElement>('[data-active="true"]')
      .forEach((el) =>
        el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }),
      );
  }, [activeCat, activeSub]);


  const selectCategory = (key: CategoryKey) => {
    if (key === activeCat) return;
    const first = categories.find((c) => c.key === key)?.subs[0];
    if (first) onSelect(key, first.key);
  };

  return (
    <nav
      ref={barRef}
      aria-label="Plan categories"
      className="sticky top-0 z-30 isolate h-72 w-full overflow-hidden rounded-2xl bg-[#0072CE]"
    >
      <Image
        src={TeamImg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[center_55%] grayscale"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#004B91]/95 via-[#0072CE]/75 to-[#0072CE]/65" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex flex-1 items-center justify-center px-4 text-center">
          <h2 data-aos="fade-left" data-aos-delay="300" className="text-2xl font-normal tracking-tight text-white/40! italic sm:text-3xl lg:text-4xl">
            Enjoy seamless connectivity with Solektra.
          </h2>
        </div>

        <div className={`flex items-center gap-6 overflow-x-auto px-4 py-3 ${hideScrollbar}`}>
          {categories.map((cat) => {
            const isActive = activeCat === cat.key;

            return (
              <button
                key={cat.key}
                id={cat.key}
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => selectCategory(cat.key)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-base font-medium transition-colors ${isActive
                  ? "border-white/40 bg-white/20 text-white"
                  : "border-transparent text-white hover:bg-white/10"
                  }`}
              >
                {icons[cat.icon]}
                {cat.label}
              </button>
            );
          })}
        </div>

        {activeCategory && activeCategory.subs.length > 0 && (
          <div className={`flex items-center gap-2 overflow-x-auto border-t border-white/20 px-4 py-3 ${hideScrollbar}`}>
            {activeCategory.subs.map((sub) => {
              const isActive = activeSub === sub.key;

              return (
                <button
                  key={sub.key}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => onSelect(activeCat, sub.key)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition-colors ${isActive
                    ? "border-white/50 bg-white font-medium text-[#0072CE]"
                    : "border-transparent text-white/90 hover:bg-white/15"
                    }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};
export default PlansTopBar;
