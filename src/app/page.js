/** @format */

import HeroSection from "@/components/sections/HeroSection";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <Navbar>  </Navbar>
      <HeroSection></HeroSection>
      <Footer></Footer>
    </div>
  );
}
