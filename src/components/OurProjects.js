"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

// Note: Add specific area names (e.g. Pattom, Kowdiar) and confirm whether each
// image is a Completed Photo or 3D Render once verified by the EDAM team.
const initialProjects = [
  {
    id: 0,
    title: "Lumiere Residences",
    homeType: "3BHK Apartment Interior",
    location: "Trivandrum",
    img: "/projects/p1.webp",
    category: "3BHK Apartment",
    alt: "Modern living room interior by EDAM, Trivandrum — Lumiere Residences",
    desc: "A warm, layered living space where lighting and texture were planned in 3D before construction began.",
  },
  {
    id: 1,
    title: "Elysium Villas",
    homeType: "Duplex Villa Interior",
    location: "Trivandrum",
    img: "/projects/p2.webp",
    category: "Villa Interior",
    alt: "Contemporary duplex villa living and dining interior in Trivandrum by EDAM",
    desc: "Open-plan living and dining interior with layered ceiling lighting, neutral seating and warm timber accents.",
  },
  {
    id: 2,
    title: "The Grand Maison",
    homeType: "Luxury Living Room",
    location: "Trivandrum",
    img: "/projects/p3.webp",
    category: "Luxury Interior",
    alt: "Luxury living room with teal velvet seating and warm lighting by EDAM, Trivandrum",
    desc: "A warm, layered living space where lighting and texture were planned in 3D before construction began.",
  },
  {
    id: 3,
    title: "Serenity Villas",
    homeType: "Modern Residence Interior",
    location: "Trivandrum",
    img: "/projects/p4.webp",
    category: "Villa Interior",
    alt: "Modern living room TV wall unit with marble backdrop and wooden shelving by EDAM, Trivandrum",
    desc: "Custom media wall, marble backdrop and walnut storage designed to balance daily function with clean style.",
  },
  {
    id: 4,
    title: "Arbor Estate",
    homeType: "Dining & Hospitality Interior",
    location: "Trivandrum",
    img: "/projects/p5.webp",
    category: "Estate / Dining",
    alt: "Architectural timber ceiling and modern dining interior by EDAM, Trivandrum",
    desc: "Sculpted wooden ceiling feature, natural daylighting and custom seating coordinated from concept to finish.",
  },
  {
    id: 5,
    title: "Nova Heights",
    homeType: "Compact Living Space",
    location: "Trivandrum",
    img: "/projects/p6.webp",
    category: "Residential",
    alt: "Minimal wooden coffee table and neutral living space styled by EDAM, Trivandrum",
    desc: "Clean furniture styling, warm wood finishes and a functional seating layout tailored for everyday living.",
  },
];

export default function OurProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [isHovered, setIsHovered] = useState(false);

  const rotateLeft = useCallback(() => {
    setProjects((prev) => [...prev.slice(1), prev[0]]);
  }, []);

  const rotateRight = useCallback(() => {
    setProjects((prev) => [
      prev[prev.length - 1],
      ...prev.slice(0, prev.length - 1),
    ]);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(rotateLeft, 4500);
    return () => clearInterval(interval);
  }, [isHovered, rotateLeft]);

  const featuredId = projects[2]?.id;

  return (
    <section
      id="our-projects"
      className="bg-black py-20 md:py-32 text-white relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#d6c29f]/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="text-center mb-14 md:mb-20 px-6">
        <p className="text-[10px] font-semibold tracking-[0.3em] text-[#d6c29f]/60 uppercase mb-4">
          Portfolio
        </p>
        <h2 className="text-4xl md:text-6xl font-light tracking-widest">
          <span className="text-[#d6c29f]">OUR</span> PROJECTS
        </h2>
        <p className="mt-4 text-sm md:text-base text-white/70 tracking-wide">
          Recent Home Interior Projects in Trivandrum
        </p>
        <div className="flex items-center justify-center gap-3 mt-5">
          <div className="h-px w-12 bg-[#d6c29f]/30" />
          <p className="text-white/40 text-[12px] tracking-widest uppercase">
            {initialProjects.length} Projects
          </p>
          <div className="h-px w-12 bg-[#d6c29f]/30" />
        </div>
      </div>

      {/* Nav arrows */}
      <button
        type="button"
        onClick={rotateRight}
        aria-label="Previous project"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 hover:border-[#d6c29f]/60 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:bg-white/10"
      >
        <ChevronLeftIcon className="w-5 h-5 text-white/70 hover:text-white" />
      </button>

      <button
        type="button"
        onClick={rotateLeft}
        aria-label="Next project"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 hover:border-[#d6c29f]/60 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:bg-white/10"
      >
        <ChevronRightIcon className="w-5 h-5 text-white/70 hover:text-white" />
      </button>

      {/* Desktop layout */}
      <div className="hidden md:flex justify-center items-end gap-4 px-20">
        {projects.slice(0, 5).map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Mobile layout — show 3 cards */}
      <div className="flex md:hidden justify-center items-end gap-3 px-4">
        {projects.slice(1, 4).map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index + 1}
            mobile
          />
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-10">
        {initialProjects.map((project) => (
          <div
            key={project.id}
            className={
              "h-px transition-all duration-300 " +
              (project.id === featuredId
                ? "w-8 bg-[#d6c29f]"
                : "w-4 bg-white/20")
            }
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, mobile = false }) {
  const featured = index === 2;

  const sizes = mobile
    ? featured
      ? "w-[200px] h-[300px]"
      : "w-[96px] h-[190px]"
    : featured
    ? "w-[360px] h-[540px]"
    : index === 1 || index === 3
    ? "w-[240px] h-[420px]"
    : "w-[180px] h-[320px]";

  return (
    <article
      className={
        "relative rounded-3xl overflow-hidden transition-all duration-500 group shrink-0 " +
        sizes
      }
    >
      <Image
        src={project.img}
        alt={project.alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

      {/* Category badge */}
      {featured && project.category && (
        <div className="absolute top-4 left-4">
          <span className="bg-black/55 backdrop-blur-sm border border-[#d6c29f]/40 text-[#d6c29f] text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
            {project.category}
          </span>
        </div>
      )}

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 w-full px-4 md:px-5 py-4 md:py-5">
        {featured && (
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-4 h-px bg-[#d6c29f]/70" />
            <span className="text-[#d6c29f]/80 text-[9px] tracking-[0.2em] uppercase">
              {project.homeType} · {project.location}
            </span>
          </div>
        )}
        <h3 className={"font-medium leading-snug text-white " + (featured ? "text-lg md:text-xl" : "text-sm")}>
          {project.title}
        </h3>
        {!featured && !mobile && (
          <p className="text-white/65 text-[11px] mt-1">
            {project.homeType} · {project.location}
          </p>
        )}
        {featured && project.desc && (
          <p className="text-white/75 text-[11px] md:text-[12px] mt-2 leading-relaxed line-clamp-3">
            {project.desc}
          </p>
        )}
        {featured && (
          <Link
            href="/projects"
            className="mt-3 md:mt-4 inline-flex items-center gap-2 text-[#d6c29f] text-[11px] font-semibold tracking-wider uppercase group-hover:gap-3 transition-all duration-200"
          >
            View Project
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-3.5 h-3.5"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        )}
      </div>
    </article>
  );
}
