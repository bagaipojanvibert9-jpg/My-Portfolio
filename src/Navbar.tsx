import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-amber-500">Jan Vibert</div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl focus:outline-none"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-6">
          <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
          <li><a href="#about" className="hover:text-amber-500 transition-colors">About</a></li>
          <li><a href="#skills" className="hover:text-amber-500 transition-colors">Skills</a></li>
          <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact</a></li>
        </ul>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <ul className="md:hidden bg-slate-800 px-6 py-4 space-y-3 border-t border-slate-700">
          <li><a href="#home" onClick={() => setIsOpen(false)} className="block hover:text-amber-500">Home</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)} className="block hover:text-amber-500">About</a></li>
          <li><a href="#skills" onClick={() => setIsOpen(false)} className="block hover:text-amber-500">Skills</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)} className="block hover:text-amber-500">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}