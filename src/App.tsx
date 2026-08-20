import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./about";
import Skills from "./Skills";
import Contact from "./Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Contact />
    </div>
  );
}