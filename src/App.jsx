import Portfolio from "./components/Portfolio.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./components/About.jsx";
import { FlickeringGrid } from "@/components/ui/flickering-grid.jsx";
import Contact from "./components/Contact.jsx";
import { Toaster } from "@/components/ui/sonner.jsx";

function App() {
  return (
    <>
      <div className="dark relative min-h-full max-w-screen bg-slate-950 text-white">
        {/* <LightRays /> */}
        <FlickeringGrid
          className="pointer-events-none absolute inset-2 z-0"
          color="rgb(96, 165, 250)"
          squareSize={6}
          gridGap={8}
        />
        <div className="border- flex min-h-screen max-w-7xl flex-col border-yellow-400 md:mx-auto">
          <Navbar />
          <Hero />
          <Portfolio />
          <About />
          <Contact />
          <Footer />
        </div>
        <Toaster richColors />
      </div>
    </>
  );
}

export default App;
