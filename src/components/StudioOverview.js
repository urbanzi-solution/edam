import {
  SparklesIcon,
  MapPinIcon,
  MapIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";

const studioFacts = [
  {
    label: "What we do",
    value:
      "Interior design, decoration, 3D visualisation, renovation, MEP and construction coordination",
    icon: SparklesIcon,
  },
  {
    label: "Based in",
    value: "Puliyarakonam, Vilappil, Thiruvananthapuram (Trivandrum), Kerala 695573",
    icon: MapPinIcon,
  },
  {
    label: "Areas served",
    value:
      "Pattom, Kazhakuttom, Technopark, Kowdiar, Vazhuthacaud, Vattiyoorkavu, Thiruvallam",
    icon: MapIcon,
  },
  {
    label: "Typical timeline",
    value: "45–75 days for a 2BHK fit-out",
    icon: ClockIcon,
  },
  {
    label: "Typical budget",
    value: "From ₹3.5–5 lakh for a 2BHK, design and execution",
    icon: CurrencyRupeeIcon,
  },
  {
    label: "Consultation",
    value: "Free site visit",
    icon: CheckBadgeIcon,
  },
  // TODO: Add { label: "Founded by", value: "<Founder name>, <year>" } once confirmed by client.
];

export default function StudioOverview() {
  return (
    <section
      id="studio-overview"
      aria-labelledby="studio-overview-heading"
      className="bg-[#0b0b0b] border-y border-white/10 py-20 md:py-28 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c29f]/70 uppercase mb-4">
            Studio at a Glance
          </p>
          <h2
            id="studio-overview-heading"
            className="text-3xl md:text-5xl font-light leading-tight tracking-wide text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Your Interior Decorator in Trivandrum,{" "}
            <span className="text-[#d6c29f]">From First Sketch to Handover</span>
          </h2>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studioFacts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#d6c29f]/40 p-6 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-5 h-5 text-[#d6c29f] shrink-0" aria-hidden="true" />
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d6c29f]">
                    {fact.label}
                  </dt>
                </div>
                <dd className="text-sm md:text-[15px] text-white/85 leading-relaxed">
                  {fact.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
