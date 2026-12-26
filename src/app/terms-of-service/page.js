export const metadata = {
  title: "Terms of Service",
  description:
    "Read the terms of service governing the use of the EDAM Design Studio website and consultation enquiries in Trivandrum.",
  alternates: {
    canonical: "https://www.edamdesignstudio.com/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-[#d6c29f]/70 uppercase mb-4">
          Legal
        </p>
        <h1
          className="text-4xl md:text-5xl font-light text-white mb-6"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Terms of Service
        </h1>
        <p className="text-sm text-white/50 mb-12">
          Effective Date: December 26, 2026
        </p>

        <div className="space-y-10 text-sm md:text-base text-white/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              1. Website Use
            </h2>
            <p>
              This website provides general information about the interior
              design, decoration, 3D visualisation, renovation, MEP, and
              construction coordination services offered by EDAM Design Studio
              in Thiruvananthapuram (Trivandrum), Kerala.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              2. Estimates &amp; Timelines
            </h2>
            <p>
              Budget ranges and timelines shown on this website (such as typical
              2BHK fit-out estimates) are indicative only. Final project costs,
              materials, deliverables, and schedules are confirmed in writing
              after a site visit and mutual agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              3. Intellectual Property
            </h2>
            <p>
              All text, branding, logos, 3D visualisations, and project images
              displayed on this site belong to EDAM Design Studio or are used
              with permission. They may not be copied, redistributed, or used
              commercially without written consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              4. Project Agreements
            </h2>
            <p>
              Submitting an enquiry or booking a free consultation does not
              create a binding service contract. Specific project terms,
              revisions, payment milestones, and warranties are set out in the
              signed project agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              5. Contact Information
            </h2>
            <p>
              For questions regarding these terms, contact EDAM Design Studio at{" "}
              <a
                href="mailto:edamdesignstudio.eds@gmail.com"
                className="text-[#d6c29f] underline underline-offset-4"
              >
                edamdesignstudio.eds@gmail.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+918921277670"
                className="text-[#d6c29f] underline underline-offset-4"
              >
                +91 89212 77670
              </a>
              . Address: Vattiyoorkkav Puliyarakkonam Rd, Puliyarakonam,
              Vilappil, Thiruvananthapuram, Kerala 695573.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
