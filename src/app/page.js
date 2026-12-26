import HeroSection from "@/components/HeroSection";
import WhoAreWe from "@/components/WhoAreWe";
import StudioOverview from "@/components/StudioOverview";
import HowItWorks from "@/components/HowItWorks";
import OurProjects from "@/components/OurProjects";
import WhyChooseEdam from "@/components/WhyChooseEdam";
import Services from "@/components/Services";
import InspiringProjects from "@/components/InspiringProjects";
// import Testimonials from "@/components/Testimonials"; // Enable once 3 real client reviews & Google Reviews URL are confirmed
import HomeFAQ from "@/components/HomeFAQ";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: {
    absolute: "Interior Designers in Trivandrum | Interior Decorator – EDAM",
  },
  description:
    "Interior designers in Trivandrum for home interiors, renovation and decoration. See your home in 3D before work starts. Book a free consultation.",
  keywords: [
    "interior designers in Trivandrum",
    "interior decorator in Trivandrum",
    "home interiors Trivandrum",
    "3D interior design Thiruvananthapuram",
  ],
  alternates: {
    canonical: "https://www.edamdesignstudio.com/",
  },
  openGraph: {
    title: "Interior Designers in Trivandrum | Interior Decorator – EDAM",
    description:
      "Interior designers in Trivandrum for home interiors, renovation and decoration. See your home in 3D before work starts. Book a free consultation.",
    url: "https://www.edamdesignstudio.com/",
    images: ["/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhoAreWe />
      <StudioOverview />
      <HowItWorks />
      <OurProjects />
      <Services />
      <InspiringProjects />
      {/* <Testimonials /> */}
      <WhyChooseEdam />
      <HomeFAQ />
      <FinalCTA />
    </main>
  );
}
