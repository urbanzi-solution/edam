import {
  LightBulbIcon,
  ClipboardDocumentListIcon,
  CubeTransparentIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

const steps = [
  {
    number: "01",
    title: "Design & 3D Visualisation",
    text: "You see your home before a single wall is touched.",
    icon: LightBulbIcon,
    active: false,
  },
  {
    number: "02",
    title: "Approval & Planning",
    text: "Materials, costs, and timelines locked before work begins.",
    icon: ClipboardDocumentListIcon,
    active: true,
  },
  {
    number: "03",
    title: "Execution",
    text: "Our team coordinates construction and fit-out on site.",
    icon: CubeTransparentIcon,
    active: false,
  },
  {
    number: "04",
    title: "Handover",
    text: "Snagging, cleaning, and final walk through. Your home, ready to live in.",
    icon: StarIcon,
    active: true,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative w-full py-24 md:py-32 bg-black text-white"
    >
      {/* Title */}
      <div className="text-center px-6 mb-16 md:mb-20">
        <h2 className="text-4xl md:text-6xl font-light tracking-widest">
          HOW IT <span className="text-[#d6c29f]">WORKS</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-white/70 tracking-wide">
          How Our Interior Design Process Works in Trivandrum
        </p>
      </div>

      {/* Ordered List for Google list snippets */}
      <ol className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 items-stretch list-none">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <li
              key={step.number}
              className="flex flex-col items-center text-center h-full"
            >
              {/* Icon with step badge */}
              <div className="relative mb-8">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition ${
                    step.active ? "bg-[#d6c29f]" : "bg-white"
                  }`}
                >
                  <Icon className="w-7 h-7 text-black" aria-hidden="true" />
                </div>
                <span className="absolute -top-2 -right-3 bg-black border border-[#d6c29f] text-[#d6c29f] text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full">
                  {step.number}
                </span>
              </div>

              {/* Card */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/30 rounded-3xl px-6 py-6 w-full max-w-xs flex-1 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-[#d6c29f] hover:bg-white/15">
                <h3 className="text-lg font-medium mb-3">
                  <span className="text-[#d6c29f] mr-1.5">
                    {parseInt(step.number, 10)}.
                  </span>
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed text-white/80">
                  {step.text}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
