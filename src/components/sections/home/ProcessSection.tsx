'use client';

interface Step {
  num: string;
  title: string;
  desc: string;
}

interface Props {
  messages: Record<string, string>;
  steps: Step[];
}

export default function ProcessSection({ messages, steps }: Props) {
  const titleParts = messages['process.title'].split(' ');
  const last = titleParts.pop() ?? '';

  return (
    <section id="process" className="section section--proto process-section-proto">
      <div className="container-proto">
        <span className="sec-eyebrow-proto">{messages['process.label']}</span>

        <div className="section-head-proto">
          <h2 className="section-title-proto gsap-reveal">
            {titleParts.join(' ')}{' '}
            <span className="gradient-text">{last}</span>
          </h2>
          <p className="section-desc-proto">{messages['process.sub']}</p>
        </div>

        <div className="process-grid-proto gsap-stagger">
          {steps.map((step, i) => (
            <article key={i} className="process-card-proto">
              <span className="process-card-proto__num font-en">{step.num}</span>
              <h3 className="process-card-proto__title">{step.title}</h3>
              <p className="process-card-proto__desc">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
