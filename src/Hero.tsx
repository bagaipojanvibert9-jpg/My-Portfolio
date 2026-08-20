export default function Hero() {
  return (
    <section id="home" className="flex flex-col-reverse md:flex-row items-center justify-between px-8 py-16 max-w-6xl mx-auto gap-8">
      <div className="flex-1 space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800">Hi I'm Jan Vibert Bagaipo</h1>
        <h2 className="text-2xl md:text-3xl text-amber-600 font-semibold">I'm a UI/UX Designer</h2>
        <p className="text-slate-600 text-lg">Passionate about creating intuitive and digital experiences</p>

        <div className="flex gap-4 text-2xl text-slate-700 pt-2">
          <a href="#" className="hover:text-amber-500 transition-colors"><i className="fab fa-twitter"></i></a>
          <a href="#" className="hover:text-amber-500 transition-colors"><i className="fab fa-instagram"></i></a>
        </div>

        <div className="pt-4">
          <a
            href="/your-cv-link.pdf"
            download
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg shadow transition-all"
          >
            Download CV
          </a>
        </div>
      </div>

      <div className="flex-1 flex justify-center">
        <img
          src="/bagaipo.jpg"
          alt="Jan Vibert - UI/UX Designer"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-xl border-4 border-amber-500"
        />
      </div>
    </section>
  );
}