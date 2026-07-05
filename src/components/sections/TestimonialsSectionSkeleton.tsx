export default function TestimonialsSectionSkeleton() {
  return (
    <section id="testimonials" className="section section-alt testimonials-section" aria-busy="true">
      <div className="container">
        <div className="sec-header">
          <div className="testimonials-skeleton testimonials-skeleton--eyebrow" />
          <div className="testimonials-skeleton testimonials-skeleton--title" />
        </div>

        <div className="testimonials-clients">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="testimonials-client">
              <div className="testimonials-skeleton testimonials-skeleton--photo" />
              <div className="testimonials-skeleton testimonials-skeleton--name" />
              <div className="testimonials-skeleton testimonials-skeleton--role" />
            </div>
          ))}
        </div>

        <div className="testimonials-quotes">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="testimonials-skeleton testimonials-skeleton--card" />
          ))}
        </div>
      </div>
    </section>
  );
}
