"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { serviceGroups } from "@/lib/content";

// Tabbed care categories. Deep links like /services#memory open that tab.
export default function ServicesTabs() {
  const [active, setActive] = useState(serviceGroups[0].id);
  const tabRefs = useRef({});

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (serviceGroups.some((g) => g.id === id)) {
        setActive(id);
        document.getElementById("care-tabs")?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function onKeyDown(e, index) {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = serviceGroups[(index + dir + serviceGroups.length) % serviceGroups.length];
    setActive(next.id);
    tabRefs.current[next.id]?.focus();
  }

  const group = serviceGroups.find((g) => g.id === active);

  return (
    <div id="care-tabs" className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
      <div role="tablist" aria-label="Care categories" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {serviceGroups.map((g, i) => {
          const selected = g.id === active;
          return (
            <button
              key={g.id}
              ref={(el) => (tabRefs.current[g.id] = el)}
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`panel-${g.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(g.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 rounded-xl px-5 py-4 text-left transition-colors lg:border-l-4 lg:rounded-l-none ${
                selected ? "bg-ink text-paper lg:border-lime" : "bg-paper text-ink hover:bg-paper/60 lg:border-transparent"
              }`}
            >
              <span className="block whitespace-nowrap font-display text-lg">{g.title}</span>
              <span className={`hidden text-sm lg:block ${selected ? "text-paper/60" : "text-ink-soft"}`}>
                {g.items.length} services
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`} key={group.id} className="rise overflow-hidden rounded-3xl bg-paper">
        <div className="relative aspect-[16/7]">
          <Image src={group.image} alt="" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
          <div className="absolute bottom-0 p-6 text-paper sm:p-8">
            <h3 className="text-[clamp(1.8rem,3.5vw,2.6rem)]">{group.title}</h3>
            <p className="mt-2 max-w-xl text-paper/85">{group.summary}</p>
          </div>
        </div>
        <dl className="grid gap-px bg-line sm:grid-cols-2">
          {group.items.map(([term, detail]) => (
            <div key={term} className="bg-paper p-6 sm:p-7 sm:last:odd:col-span-2">
              <dt className="flex items-center gap-3 font-bold">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-tide" />
                {term}
              </dt>
              <dd className="mt-2 text-ink-soft">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
