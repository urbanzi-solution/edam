const reasons = [
  {
    number: "01",
    title: "See your home before it's built",
    text: "Every project starts with realistic 3D renders. You can check the layout, colours and lighting, and ask for changes while they are still easy to make. Revisions are included in the design phase.",
  },
  {
    number: "02",
    title: "Costs and timelines agreed upfront",
    text: "Materials, budget and schedule are fixed before work begins. After a free site visit, you get an itemised estimate, so you know where the money goes.",
  },
  {
    number: "03",
    title: "One team from design to handover",
    text: "Design, 3D visualisation, construction coordination, MEP and final snagging all happen under one roof. You don't need to chase separate contractors.",
  },
  {
    number: "04",
    title: "We stay involved on site",
    text: "Many studios hand over drawings and step back. We coordinate contractors, timelines and quality during construction, and walk through the finished home with you at handover.",
  },
  {
    number: "05",
    title: "Engineers for the technical work",
    text: "Electrical, plumbing and mechanical work is planned by certified engineers, so the wiring and pipes behind your walls are done right.",
  },
  {
    number: "06",
    title: "Designers who know Trivandrum",
    text: "We work across Pattom, Kazhakuttom, Technopark, Kowdiar, Vazhuthacaud, Vattiyoorkavu and Thiruvallam. We know local plots, apartment layouts and what suits Kerala's weather.",
  },
];

export default function WhyChooseEdam() {
  return (
    <section
      id="why-choose-edam"
      aria-labelledby="why-choose-heading"
      className="bg-[#0b0b0b] border-y border-white/10 py-24 md:py-32 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c29f]/70 uppercase mb-4">
            Why EDAM
          </p>
          <h2
            id="why-choose-heading"
            className="text-3xl md:text-5xl font-light leading-tight tracking-wide text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Why Choose EDAM as Your{" "}
            <span className="text-[#d6c29f]">
              Interior Designers in Trivandrum
            </span>
          </h2>
          <p className="mt-6 text-white/75 text-sm md:text-base leading-relaxed">
            Choose a studio that shows you the design in 3D, agrees the cost
            before work starts, and stays on site until handover. That is how
            EDAM works, and it is why homeowners across Trivandrum trust us with
            their interiors.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none">
          {reasons.map((item) => (
            <li
              key={item.number}
              className="rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#d6c29f]/50 p-7 md:p-8 transition-all duration-300"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-[#d6c29f]">
                {item.number}
              </span>
              <h3 className="mt-4 text-xl font-medium text-white leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
