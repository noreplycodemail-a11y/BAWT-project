import { useEffect } from "react";
import Hero from "../components/Hero";
import TrustOverview from "../components/TrustOverview";
import About from "../components/About";
import Commitments from "../components/Commitments";
import ExecutionJourney from "../components/ExecutionJourney";
import FocusAreas from "../components/FocusAreas";
import Team from "../components/Team";
import { ScrollTrigger } from "../utils/gsapHome";

export default function HomePage() {
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <Hero />
      <TrustOverview />
      <About />
      <FocusAreas />
      <Commitments />
      <ExecutionJourney />
      <Team />
    </>
  );
}
