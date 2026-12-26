"use client";

import Link from "next/link";
import Image from "next/image";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const services = [
  { label: "Interior Design & Fit-Out", href: "/services/interior-design" },
  { label: "Home Renovation", href: "/services/renovation" },
  { label: "Remodelling", href: "/services/remodelling" },
  { label: "MEP Services", href: "/services/mep-services" },
  { label: "Construction Coordination", href: "/services/construction" },
  { label: "Post-Construction", href: "/services/post-construction" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block">
            <Image
              src="/logo.png"
              alt="EDAM Design Studio Logo"
              width={140}
              height={50}
              className="object-contain"
            />
          </Link>

          <p className="text-sm text-white/65 mt-4 leading-relaxed">
            EDAM is an interior design studio in Trivandrum. We design, decorate
            and build homes, from the first 3D concept to the final handover.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-white/80 mb-4">
            Navigation
          </h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li>
              <Link href="/about" className="hover:text-[#d6c29f] transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[#d6c29f] transition">
                Services
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-[#d6c29f] transition">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#d6c29f] transition">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#d6c29f] transition">
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-[#d6c29f] transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service"
                className="hover:text-[#d6c29f] transition"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-white/80 mb-4">
            Services
          </h3>
          <ul className="space-y-3 text-sm text-white/60">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="hover:text-[#d6c29f] transition"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-white/80 mb-4">
            Contact
          </h3>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex items-start gap-3">
              <EnvelopeIcon className="w-4 h-4 mt-0.5 shrink-0 text-[#d6c29f]" />
              <a
                href="mailto:edamdesignstudio.eds@gmail.com"
                className="hover:text-white transition break-all"
              >
                edamdesignstudio.eds@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <PhoneIcon className="w-4 h-4 mt-0.5 shrink-0 text-[#d6c29f]" />
              <div className="flex flex-col gap-1">
                <a
                  href="tel:+919188330605"
                  className="hover:text-white transition"
                >
                  +91 91883 30605
                </a>
                <a
                  href="tel:+918921277670"
                  className="hover:text-white transition"
                >
                  +91 89212 77670
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0 text-[#d6c29f]" />
              <span>
                Vattiyoorkkav Puliyarakkonam Rd, Puliyarakonam, Vilappil,
                Thiruvananthapuram, Kerala 695573
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 mt-16 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} EDAM Design Studio. All rights reserved.
      </div>
    </footer>
  );
}
