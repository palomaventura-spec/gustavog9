import G9Soundtrack from "@/sections/home/G9Soundtrack";
import SpecialHighlight from "@/sections/home/SpecialHighlight";
import VideoArchive from "@/sections/home/VideoArchive";
import G9Media from "@/sections/home/G9Media";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/sections/home/Hero";
import FeaturedVideo from "@/sections/home/FeaturedVideo";
import ScoutRoom from "@/sections/home/ScoutRoom";

import Statistics from "@/sections/home/Statistics";
import Achievements from "@/sections/home/Achievements";
import Introduction from "@/sections/home/Introduction";
import PlayerInformation from "@/sections/home/PlayerInformation";
import Timeline from "@/sections/home/Timeline";
import Clubs from "@/sections/home/Clubs";
import Instagram from "@/sections/home/Instagram";
import Contact from "@/sections/home/Contact";
import Partners from "@/sections/home/Partners";

import PersonSchema from "@/components/seo/PersonSchema";

export default function Home() {
  return (
    <>
      <PersonSchema />

      <Navbar />

      <main>
        <Hero />
        <G9Soundtrack />
        <FeaturedVideo />
        <SpecialHighlight />
        <ScoutRoom />
        <VideoArchive />
        <G9Media />

        <Statistics />
        <Achievements />
        <Introduction />
        <PlayerInformation />
        <Timeline />
        <Clubs />
        <Instagram />
        <Contact />
        <Partners />
      </main>

      <Footer />
    </>
  );
}