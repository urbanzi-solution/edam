"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const downVariant = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0 },
};

const upVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const galleryImages = [
  {
    src: "/who1.webp",
    alt: "Minimalist wooden lounge chairs with grey upholstered cushions in a sunlit modern room",
  },
  {
    src: "/who2.webp",
    alt: "White boucle accent armchair with knit throw beside classic glass doors in a warm living room",
  },
  {
    src: "/who3.webp",
    alt: "Modern dining table set with black cane-back chairs and indoor greenery styled by EDAM",
  },
  {
    src: "/who4.webp",
    alt: "Compact wooden dining table with black chairs, indoor plants and warm timber wall panelling",
  },
];

export default function WhoAreWe() {
  return (
    <section className="relative bg-black py-20 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative">
        {/* Real semantic H2 heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c39a]/70 uppercase mb-3">
            About EDAM
          </p>
          <h2 className="text-4xl md:text-6xl font-light tracking-[0.2em] uppercase text-white">
            <span className="text-[#d6c39a]">Who</span> We Are
          </h2>
        </motion.div>

        {/* ── MOBILE LAYOUT ── */}
        <div className="flex flex-col items-center gap-10 md:hidden">
          <div className="grid grid-cols-2 gap-4 w-full">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                variants={i % 2 === 0 ? downVariant : upVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.1 }}
                className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" />
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-4 w-full">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white text-center">
              <p className="text-[13px] leading-relaxed">
                We work on homes across Trivandrum — from apartments in Pattom and villas in Kazhakuttom to full renovations in Technopark-adjacent residential areas.
              </p>
            </div>
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white">
              <p className="text-[13px] leading-relaxed">
                EDAM is a Trivandrum-based interior design studio that handles every stage of your project — from the first 3D concept to the final coat of paint.
              </p>
            </div>
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white">
              <p className="text-[13px] leading-relaxed">
                Unlike studios that hand over drawings and disappear, we stay involved through construction coordination, MEP planning, and post-construction snagging.
              </p>
            </div>
          </div>
        </div>

        {/* ── DESKTOP LAYOUT ── */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-4 gap-6 items-start relative z-10">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                variants={i % 2 === 0 ? downVariant : upVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.1 }}
                className={`relative w-full h-[380px] rounded-[32px] overflow-hidden ${
                  i % 2 === 1 ? "mt-16" : ""
                }`}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" />
              </motion.div>
            ))}
          </div>

          {/* Glass info cards arranged cleanly below/overlapping bottom */}
          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto -mt-12 relative z-20 px-4">
            <div className="backdrop-blur-xl bg-black/60 border border-white/20 rounded-2xl px-5 py-4 text-white">
              <p className="text-sm leading-relaxed text-white/90">
                EDAM is a Trivandrum-based interior design studio that handles every stage of your project — from the first 3D concept to the final coat of paint.
              </p>
            </div>

            <div className="backdrop-blur-xl bg-black/60 border border-[#d6c39a]/35 rounded-2xl px-5 py-4 text-center text-white">
              <p className="text-sm leading-relaxed text-white/90">
                We work on homes across Trivandrum — from apartments in Pattom and villas in Kazhakuttom to full renovations in Technopark-adjacent residential areas.
              </p>
            </div>

            <div className="backdrop-blur-xl bg-black/60 border border-white/20 rounded-2xl px-5 py-4 text-white">
              <p className="text-sm leading-relaxed text-white/90">
                Unlike studios that hand over drawings and disappear, we stay involved through construction coordination, MEP planning, and post-construction snagging.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
