// Ready-to-enable Testimonials section.
// Replace `reviews` and `GOOGLE_REVIEWS_URL` with 3 REAL verified client reviews
// and your Google Business Profile reviews link, then uncomment <Testimonials />
// in src/app/page.js.

const GOOGLE_REVIEWS_URL = "";

const reviews = [
  // {
  //   quote: "",
  //   name: "",
  //   area: "",
  // },
];

export default function Testimonials() {
  if (reviews.length === 0) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-black py-24 md:py-28 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c29f]/70 uppercase mb-4">
            Client Stories
          </p>
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-5xl font-light tracking-wide text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            What Our <span className="text-[#d6c29f]">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <blockquote
              key={`${review.name}-${index}`}
              className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 flex flex-col justify-between"
            >
              <p className="text-sm md:text-[15px] text-white/85 leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-white/10 text-xs tracking-wider uppercase text-[#d6c29f]">
                — {review.name}, {review.area}, Trivandrum
              </footer>
            </blockquote>
          ))}
        </div>

        {GOOGLE_REVIEWS_URL && (
          <div className="text-center mt-12">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#d6c29f]/50 hover:border-[#d6c29f] text-[#d6c29f] text-xs font-semibold tracking-[0.18em] uppercase px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Read More Reviews on Google
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
