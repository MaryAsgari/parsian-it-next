export default function TestimonialsSectionSkeleton() {
  return (
    <section id="testimonials" className="section section-alt testimonials-section" aria-busy="true">
      <div className="container">
        <div className="sec-header">
          <div className="testimonials-skeleton testimonials-skeleton--eyebrow" />
          <div className="testimonials-skeleton testimonials-skeleton--title" />
        </div>

        <div className="testimonials-marquee-wrap">
          <div className="infinite-marquee__group" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="testimonials-marquee-card" style={{ opacity: 0.6 }}>
                <div className="testimonials-skeleton testimonials-skeleton--photo" />
                <div className="testimonials-skeleton testimonials-skeleton--name" />
                <div className="testimonials-skeleton testimonials-skeleton--role" />
                <div className="testimonials-skeleton testimonials-skeleton--card" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
