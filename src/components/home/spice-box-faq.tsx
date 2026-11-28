"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { type FaqTopic, faqTopics, faqs } from "@/data/faqs";
import { company } from "@/data/site";

const byId = Object.fromEntries(faqTopics.map((t) => [t.id, t])) as Record<string, FaqTopic>;

/**
 * "Questions, answered" as a masala dabba: the six bowls are the topics,
 * the centre bowl shows every question. Picking a bowl filters the list on
 * the right. Chips under the box do the same for anyone who prefers words.
 */
export function SpiceBoxFaq() {
  const [topic, setTopic] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  const baseId = useId();

  const list = topic ? faqs.filter((f) => f.topic === topic) : faqs;
  const current = topic ? byId[topic] : null;

  const choose = (id: string | null) => {
    setTopic(id);
    const first = id ? faqs.find((f) => f.topic === id) : faqs[0];
    setOpen(first?.q ?? null);
  };

  return (
    <section className="relative mt-20 overflow-hidden bg-blush py-20 sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        {/* left: heading, spice box, help */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Ask the spice box</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-4xl">
            Questions about Pramukh? <span className="text-chilli-600">Answered.</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Every Indian kitchen keeps its spices in a masala dabba. We keep our answers in one too. Pick a bowl to
            open a topic.
          </p>

          <div className="mt-10 flex flex-col items-center gap-8 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row">
            <SpiceBox topic={topic} onChoose={choose} />

            <ul className="flex flex-wrap justify-center gap-2 sm:flex-col sm:justify-start" aria-label="Topics">
              <li>
                <TopicChip label="All questions" color="#6f625b" active={topic === null} onClick={() => choose(null)} />
              </li>
              {faqTopics.map((t) => (
                <li key={t.id}>
                  <TopicChip label={t.label} icon={t.icon} color={t.dark} active={topic === t.id} onClick={() => choose(t.id)} />
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex max-w-md items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-chilli-600 text-white">
              <Icon name="phone" className="size-5" />
            </span>
            <p className="text-sm leading-relaxed text-muted">
              Still curious? Call{" "}
              <a href={company.phone.href} className="font-semibold text-brand-ink hover:text-chilli-600">
                {company.phone.display}
              </a>{" "}
              or write to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand-ink hover:text-chilli-600">
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>

        {/* right: answers */}
        <div>
          <p className="flex items-center gap-2 font-display text-sm font-semibold text-brand-ink" aria-live="polite">
            <span className="size-2.5 rounded-full" style={{ background: current?.base ?? "#c8161f" }} />
            {current ? `${current.label}: ${list.length} ${list.length === 1 ? "question" : "questions"}` : `All ${list.length} questions`}
          </p>

          <ul className="mt-5 space-y-3">
            {list.map((f) => {
              const t = byId[f.topic];
              const isOpen = open === f.q;
              const id = `${baseId}-${faqs.indexOf(f)}`;
              return (
                <li
                  key={f.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${
                    isOpen ? "border-transparent shadow-[0_24px_50px_-28px_rgb(92_10_15/0.45)]" : "border-line hover:border-chilli-200"
                  }`}
                  style={{ "--spice": t.base } as CSSProperties}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : f.q)}
                      className="flex w-full items-start gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 h-4 w-1.5 shrink-0 rounded-full transition-all duration-300 ${isOpen ? "h-6" : ""}`}
                        style={{ background: t.base }}
                      />
                      <span className="flex-1">
                        {!topic && (
                          <span className="mb-0.5 block text-[0.6875rem] font-semibold uppercase tracking-widest text-muted">{t.label}</span>
                        )}
                        <span className="font-display text-base font-semibold leading-snug text-brand-ink sm:text-[1.0625rem]">{f.q}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                          isOpen ? "rotate-45 text-white" : "bg-blush text-chilli-600"
                        }`}
                        style={isOpen ? { background: t.base } : undefined}
                      >
                        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M8 3v10M3 8h10" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={id}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-400 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="pb-5 pl-[3.125rem] pr-6 sm:pl-[3.375rem]">
                        <p className="leading-relaxed text-brand-ink/80">{f.a}</p>
                        {f.link && (
                          <Link
                            href={f.link.href}
                            className="mt-3 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-chilli-600 transition-[gap] hover:gap-2.5"
                          >
                            {f.link.label} <Icon name="arrow" className="size-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* FAQ rich results for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </section>
  );
}

function TopicChip({
  label,
  icon,
  color,
  active,
  onClick,
}: {
  label: string;
  icon?: IconName;
  color: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-display text-[0.8125rem] font-medium transition ${
        active ? "border-brand-ink bg-brand-ink text-white" : "border-line bg-white text-brand-ink hover:border-chilli-200"
      }`}
    >
      {icon ? (
        <span style={active ? undefined : { color }}>
          <Icon name={icon} className="size-4" />
        </span>
      ) : (
        <span className="size-2.5 rounded-full" style={{ background: active ? "#fff" : color }} />
      )}
      {label}
    </button>
  );
}

/** Top-down steel masala dabba: six spice bowls in a ring and one in the middle. */
function SpiceBox({ topic, onChoose }: { topic: string | null; onChoose: (id: string | null) => void }) {
  return (
    <div
      role="group"
      aria-label="Spice box topics"
      className="relative aspect-square w-[min(19rem,80vw)] shrink-0 rounded-full p-[3%] shadow-[0_30px_60px_-30px_rgb(60_20_10/0.6)]"
      style={{ background: "conic-gradient(from 210deg, #f4f2ef, #b9b4ae, #ecebe8, #a39d97, #f4f2ef, #c2bdb7, #f4f2ef)" }}
    >
      <div className="relative size-full rounded-full bg-[radial-gradient(circle,#e7e4df_0%,#cdc8c2_70%,#b4aea7_100%)] shadow-[inset_0_6px_14px_rgb(0_0_0/0.22)]">
        {faqTopics.map((t, i) => {
          const a = ((i * 60 - 90) * Math.PI) / 180;
          const x = 50 + Math.cos(a) * 32;
          const y = 50 + Math.sin(a) * 32;
          return (
            <Bowl
              key={t.id}
              topic={t}
              active={topic === t.id}
              dim={topic !== null && topic !== t.id}
              style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
              onClick={() => onChoose(topic === t.id ? null : t.id)}
            />
          );
        })}
        {/* centre bowl: all questions */}
        <button
          type="button"
          onClick={() => onChoose(null)}
          aria-pressed={topic === null}
          aria-label="All questions"
          className={`absolute left-1/2 top-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#fbf8f4,#e4dcd2_70%,#c9bfb3)] font-display text-[0.6875rem] font-bold uppercase tracking-widest text-brand-ink shadow-[inset_0_0_0_4px_#d9d5d0,inset_0_4px_10px_rgb(0_0_0/0.18)] transition duration-300 hover:scale-105 ${
            topic === null ? "ring-[3px] ring-chilli-600 ring-offset-2 ring-offset-[#d6d1cb]" : ""
          }`}
        >
          All
        </button>
      </div>
    </div>
  );
}

function Bowl({
  topic,
  active,
  dim,
  style,
  onClick,
}: {
  topic: FaqTopic;
  active: boolean;
  dim: boolean;
  style: CSSProperties;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={topic.label}
      title={topic.label}
      className={`group absolute size-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full p-[7%] shadow-[0_6px_12px_-4px_rgb(0_0_0/0.35)] transition duration-300 hover:scale-[1.07] ${
        active ? "z-10 scale-[1.1] ring-[3px] ring-haldi-400 ring-offset-2 ring-offset-[#d6d1cb]" : ""
      } ${dim ? "saturate-[0.7] opacity-90 hover:opacity-100 hover:saturate-100" : ""}`}
      style={{ ...style, background: "radial-gradient(circle at 35% 30%, #fafafa, #c9c4be 60%, #9d978f)" }}
    >
      <span
        className="flex size-full items-center justify-center rounded-full shadow-[inset_0_3px_6px_rgb(0_0_0/0.25)] transition-colors duration-300"
        style={{
          background: active
            ? `radial-gradient(circle at 40% 35%, ${topic.light} 0%, ${topic.base} 55%, ${topic.dark} 100%)`
            : `radial-gradient(circle at 40% 35%, #ffffff 0%, color-mix(in oklab, ${topic.base} 14%, #fbf8f4) 70%)`,
          color: active ? "#fff" : topic.dark,
        }}
      >
        <Icon name={topic.icon} className="size-[62%] transition-transform duration-300 group-hover:scale-110" />
      </span>
    </button>
  );
}
