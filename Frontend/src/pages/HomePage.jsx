import Hero from "../components/Hero";
import TrustOverview from "../components/TrustOverview";
import About from "../components/About";
import Commitments from "../components/Commitments";
import ExecutionJourney from "../components/ExecutionJourney";
import FocusAreas from "../components/FocusAreas";
import Team from "../components/Team";

export default function HomePage() {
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
