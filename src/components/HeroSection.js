"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { useEffect } from "react";

export default function HeroSection() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rawX = useTransform(x, [-500, 500], [60, -60]);
  const rawY = useTransform(y, [-500, 500], [60, -60]);

  const moveX = useSpring(rawX, {
    stiffness: 80,
    damping: 20,
  });

  const moveY = useSpring(rawY, {
    stiffness: 80,
    damping: 20,
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      x.set(e.clientX - innerWidth / 2);
      y.set(e.clientY - innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* IMAGE */}
      <motion.div
        style={{ x: moveX, y: moveY }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/firsthero.webp"
          alt="Modern dark luxury living room interior designed by EDAM in Trivandrum"
          fill
          priority
          className="object-cover scale-110"
        />
        <div className="absolute inset-0 bg-black/55" />
      </motion.div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 md:pt-40 flex flex-col justify-center md:flex-row md:justify-between md:items-end min-h-screen pb-12 md:pb-20 gap-8 md:gap-10">
        {/* LEFT — Single semantic H1 for SEO */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          className="w-full md:max-w-[720px] shrink-0 flex flex-col items-start"
        >
          <div className="hidden md:flex items-center gap-4 mb-6">
            <div className="h-px w-16 bg-[#d6c39a] opacity-50" />
          </div>

          <div className="flex gap-4 md:gap-6 items-stretch">
            <div className="w-[3px] md:w-1 bg-[#d6c39a] rounded-full shrink-0" />

            <div className="flex flex-col gap-2">
              <span
                aria-hidden="true"
                className="hidden md:block text-[#d6c39a] leading-none select-none opacity-15"
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "clamp(72px, 8vw, 120px)",
                  lineHeight: 0.8,
                  marginBottom: "-18px",
                }}
              >
                &ldquo;
              </span>

              <h1
                className="font-light text-white leading-[1.05]"
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "clamp(38px, 6.2vw, 88px)",
                  letterSpacing: "-0.02em",
                }}
              >
                Interior Designers{" "}
                <span className="block text-[#d6c39a]">in Trivandrum</span>
              </h1>

              <div className="hidden md:flex mt-5 items-center gap-4">
                <div className="h-px w-16 bg-[#d6c39a] opacity-50" />
              </div>
            </div>
          </div>

          <div className="hidden md:flex gap-2 mt-6 ml-7" aria-hidden="true">
            <div className="w-2 h-2 rounded-full bg-[#d6c39a] opacity-30" />
            <div className="w-3 h-3 rounded-full bg-[#d6c39a] opacity-50" />
            <div className="w-2 h-2 rounded-full bg-[#d6c39a] opacity-30" />
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}
          className="text-left md:text-right max-w-full md:max-w-sm flex flex-col gap-5 md:mb-6"
        >
          <div className="flex md:justify-end">
            <div className="h-px w-16 bg-[#d6c39a] opacity-50" />
          </div>

          <p className="text-white/80 text-[14px] md:text-[15px] leading-relaxed tracking-wide">
            Looking for interior designers in Trivandrum? At EDAM, we plan your
            space, show it to you in realistic 3D, and then bring it to life on
            site. As your interior decorator in Trivandrum, we bring colours,
            lighting and furniture together so your house feels like home.
          </p>

          <div className="flex md:justify-end">
            <div className="h-px w-28 bg-[#d6c39a] opacity-25" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 md:justify-end"
          >
            <Link
              href="/contact"
              className="bg-[#d6c39a] hover:bg-[#e2d2af] text-black text-[11px] font-semibold tracking-[0.18em] uppercase px-6 py-3.5 rounded-lg transition-colors duration-200"
            >
              Book a Free Consultation
            </Link>

            <a
              href="#our-projects"
              className="border border-[#d6c39a]/50 hover:border-[#d6c39a] text-[#d6c39a] text-[11px] font-semibold tracking-[0.18em] uppercase px-6 py-3.5 rounded-lg transition-colors duration-200"
            >
              View Our Work
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
