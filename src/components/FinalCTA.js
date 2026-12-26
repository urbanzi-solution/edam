import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_URL =
  "https://wa.me/919188330605?text=Hi%20EDAM%2C%20I%27d%20like%20to%20book%20a%20free%20interior%20design%20consultation%20in%20Trivandrum.";

export default function FinalCTA() {
  return (
    <section
      id="free-consultation"
      aria-labelledby="final-cta-heading"
      className="bg-[#f6f1eb] py-20 md:py-28 px-6"
    >
      <div className="max-w-5xl mx-auto rounded-3xl bg-black text-white border border-[#d6c29f]/25 px-8 py-14 md:px-16 md:py-20 text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c29f]/80 uppercase mb-4">
          Free Site Visit
        </p>

        <h2
          id="final-cta-heading"
          className="text-3xl md:text-5xl font-light leading-tight text-white max-w-2xl mx-auto"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Planning Your Home Interiors in{" "}
          <span className="text-[#d6c29f]">Trivandrum?</span>
        </h2>

        <p className="mt-6 text-white/75 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
          Tell us about your home, and we&apos;ll arrange a free site visit. No
          pressure, just honest advice on design, budget and timeline.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="bg-[#d6c29f] hover:bg-[#e2d2af] text-black text-xs font-semibold tracking-[0.18em] uppercase px-7 py-4 rounded-lg transition-colors duration-200"
          >
            Book a Free Consultation
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-[#d6c29f]/50 hover:border-[#d6c29f] text-[#d6c29f] text-xs font-semibold tracking-[0.18em] uppercase px-7 py-4 rounded-lg transition-colors duration-200"
          >
            <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
