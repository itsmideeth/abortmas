import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Tokenomics from "./components/Tokenomics";
import Roadmap from "./components/Roadmap";
import Team from "./components/Team";
import Audit from "./components/Audit";

export default function Home() {
  return (
    <>
    <Navbar />
    <main className="min-h-screen relative z-10">
     <Hero/>
     <Tokenomics />
     <Roadmap />
     <Team />
     <Audit />
    </main>
    <Footer/>
     </>
  );
}
