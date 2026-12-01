'use client';

import SectionTitle from '@/components/ui/SectionTitle';

/** Ribbon colour per phase: plan & design → build → launch & care */
const PHASES = ['teal', 'purple', 'orange'] as const;

interface Step {
  num: string;
  title: string;
  desc: string;
}

interface Props {
  messages: Record<string, string>;
  steps: Step[];
}

const phaseOf = (i: number, n: number) => (i < 2 ? PHASES[0] : i < n - 2 ? PHASES[1] : PHASES[2]);

/**
 * Process — a pinned "story" on desktop: the section holds while scrolling
 * walks through the steps one by one (ScrollStory drives `data-active`).
 * Without JS, on small screens or with reduced motion it is a plain list.
 */
export default function ProcessSection({ messages, steps }: Props) {
  return (
    <section id="process" className="section section--proto story-process" data-steps={steps.length}>
      <div className="container-proto story-process__frame">
        <div className="story-process__head">
          <span className="sec-eyebrow-proto">{messages['process.label']}</span>
          <SectionTitle title={messages['process.title']} />
          <p className="section-desc-proto">{messages['process.sub']}</p>
        </div>

        <div className="story-process__body">
          <div className="story-process__stage" aria-hidden="true">
            <svg className="story-process__ring" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" className="story-process__track" />
              <circle cx="60" cy="60" r="54" className="story-process__meter" pathLength={1} />
            </svg>
            {steps.map((s, i) => (
              <span key={i} className="story-process__num font-en" data-phase={phaseOf(i, steps.length)} data-i={i}>
                {s.num}
              </span>
            ))}
          </div>

          <ol className="story-process__steps">
            {steps.map((step, i) => (
              <li key={i} className="story-step fold-phase" data-phase={phaseOf(i, steps.length)} data-i={i}>
                <span className="story-step__num font-en">{step.num}</span>
                <div>
                  <h3 className="story-step__title">{step.title}</h3>
                  <p className="story-step__desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
