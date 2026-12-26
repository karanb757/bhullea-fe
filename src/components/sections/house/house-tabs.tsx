"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Container } from "@/components/shared/container";
import { PhotoSplit } from "@/components/shared/photo-split";
import { panels } from "@/data/house";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** Tabs whose selection lives in the URL hash, so each one can be linked to. */
export function HouseTabs() {
  const root = useRef<HTMLDivElement>(null);
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const active = panels.some((panel) => panel.id === hash) ? hash : panels[0].id;

  useEffect(() => {
    if (panels.some((panel) => `#${panel.id}` === window.location.hash)) root.current?.scrollIntoView();
  }, []);

  function select(id: string) {
    window.history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = panels.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(panels[next].id);
    document.getElementById(`tab-${panels[next].id}`)?.focus();
  }

  return (
    <div ref={root} className="scroll-mt-16 bg-cream">
      <Container className="max-w-5xl">
        <div role="tablist" aria-label="The House" className="flex flex-wrap justify-center gap-x-2 border-b border-charcoal/10 pt-4 sm:justify-between">
          {panels.map((panel, i) => (
            <button
              key={panel.id}
              id={`tab-${panel.id}`}
              type="button"
              role="tab"
              aria-selected={active === panel.id}
              aria-controls={`panel-${panel.id}`}
              tabIndex={active === panel.id ? 0 : -1}
              onClick={() => select(panel.id)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={`border-b-2 px-3 py-3 text-lg font-semibold transition sm:px-4 sm:py-4 ${
                active === panel.id ? "border-gold-dark" : "border-transparent text-charcoal/60 hover:text-charcoal"
              }`}
            >
              {panel.label}
            </button>
          ))}
        </div>

        {panels.map((panel) => (
          <div
            key={panel.id}
            id={`panel-${panel.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${panel.id}`}
            hidden={active !== panel.id}
            className="py-14 md:py-20"
          >
            <h2 className="mx-auto max-w-3xl text-center text-3xl leading-snug md:text-4xl">{panel.intro}</h2>
            <div className="mt-12 space-y-16 md:space-y-24">
              {panel.blocks.map((block, i) => (
                <PhotoSplit key={block.title} image={block.image} alt={block.alt} title={block.title} flip={i % 2 === 1}>
                  {block.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </PhotoSplit>
              ))}
            </div>
            {panel.signature && <p className="mt-12 text-right text-2xl italic">— {panel.signature}</p>}
          </div>
        ))}
      </Container>
    </div>
  );
}
