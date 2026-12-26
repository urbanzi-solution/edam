export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the privacy policy of EDAM Design Studio in Trivandrum covering how we collect, use, and protect your contact information.",
  alternates: {
    canonical: "https://www.edamdesignstudio.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-sm text-white/50 mb-12">
          Effective Date: December 26, 2026
        </p>

        <div className="space-y-10 text-sm md:text-base text-white/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you contact EDAM Design Studio through our website, phone,
              email, or WhatsApp, we may collect personal information such as
              your name, phone number, email address, property location, and
              details about your interior design or renovation project.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              2. How We Use Your Information
            </h2>
            <p>
              We use the information you share solely to respond to your
              enquiries, schedule site visits, prepare itemised estimates, and
              deliver interior design, decoration, renovation, MEP, and
              construction coordination services. We do not sell or rent your
              personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              3. Third-Party Links &amp; Communication
            </h2>
            <p>
              Our website includes links to external platforms such as WhatsApp,
              Instagram, and Facebook. Any interaction on those platforms is
              governed by their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              4. Data Security
            </h2>
            <p>
              We take reasonable precautions to protect the personal details you
              provide from unauthorised access, disclosure, or misuse.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#d6c29f] mb-3">
              5. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or wish to update
              or delete your information, please email us at{" "}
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
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
