import {
  LandingFaq,
  LandingFeatures,
  LandingFooter,
  LandingHero,
  LandingNavbar,
} from "@/components/landing";

export default function Home() {
  return (
    <div className="app-shell min-h-screen font-sans">
      <LandingNavbar />
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingFaq />
      </main>
      <LandingFooter />
    </div>
  );
}
