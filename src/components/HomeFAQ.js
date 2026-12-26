"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    question: "How much does interior design cost in Trivandrum?",
    answer:
      "Costs vary by scope. A standard 2BHK interior design package in Trivandrum typically starts from ₹3.5–5 lakh for design + execution. Renovation and full fit-out projects range from ₹7–20 lakh depending on materials, area, and finishes. We provide a detailed, itemised estimate after a free site visit.",
  },
  {
    question: "How long does an interior design project take?",
    answer:
      "A standard 2BHK fit-out takes 45–75 days from design approval to handover. Renovation projects vary based on structural changes — typically 30–90 days. We provide a project timeline before work begins.",
  },
  {
    question: "Do you provide a 3D visualisation before starting?",
    answer:
      "Yes. Every project begins with photorealistic 3D renders so you can see exactly how your space will look before any physical work starts. Revisions are included in the design phase.",
  },
  {
    question: "What areas of Trivandrum do you serve?",
    answer:
      "We serve all areas of Trivandrum including Pattom, Kazhakuttom, Technopark, Kowdiar, Vazhuthacaud, Vattiyoorkavu, Thiruvallam, and surrounding regions.",
  },
  {
    question: "Do you handle both design and construction?",
    answer:
      "Yes. EDAM is an end-to-end studio. We handle design, 3D visualisation, construction coordination, MEP services, and post-construction handover — all under one roof.",
  },
  {
    question:
      "What is the difference between an interior designer and an interior decorator?",
    answer:
      "An interior designer plans how a space works: layout, storage, electrical points and construction details. An interior decorator styles it: colours, furniture, lighting, curtains and accessories. Most homes need both. At EDAM, one team handles planning and styling, so your home looks good and works well.",
  },
  {
    question: "Do you offer interior decoration for an existing home?",
    answer:
      "Yes. If your home is already built, we can refresh it with new colours, furniture, lighting and styling, without a full renovation.",
  },
  {
    question: "How do I book a free consultation?",
    answer:
      "Call +91 89212 77670 or WhatsApp +91 91883 30605. We'll arrange a free site visit and share an itemised estimate afterwards.",
  },
];

export default function HomeFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <section id="faq" className="bg-black py-24 md:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-14 md:mb-16">
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c29f]/70 uppercase mb-3">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-wide">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              Clear answers to common questions about our interior design and
              decoration services in Trivandrum.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-white/10 pb-6">
                <button
                  type="button"
                  aria-expanded={activeIndex === index}
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center gap-4 text-left text-white text-base md:text-lg font-medium"
                >
                  <span>{faq.question}</span>
                  <ChevronDownIcon
                    className={`w-5 h-5 shrink-0 text-[#d6c29f] transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === index ? "max-h-96 mt-4" : "max-h-0"
                  }`}
                >
                  <p className="text-white/75 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
