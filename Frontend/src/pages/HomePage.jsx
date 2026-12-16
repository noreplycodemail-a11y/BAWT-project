import Hero from "../components/Hero";
import About from "../components/About";
import CoreImpact from "../components/CoreImpact";
import Commitments from "../components/Commitments";
import FocusAreas from "../components/FocusAreas";
import Impact from "../components/Impact";
import SustainabilityModel from "../components/SustainabilityModel";
import Team from "../components/Team";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <CoreImpact />
      <Commitments />
      <FocusAreas />
      <Impact />
      <SustainabilityModel />
      <Team />
    </>
  );
}
