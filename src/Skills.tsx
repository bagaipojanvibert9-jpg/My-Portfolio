const skills = [
  { title: "UI Design", desc: "Expertise in Figma, Sketch, and Adobe XD. Creating beautiful, functional interfaces." },
  { title: "UX Research", desc: "User interviews, wireframing, usability testing, and persona development." },
  { title: "Prototyping", desc: "Building high-fidelity interactive prototypes for stakeholder review." },
  { title: "Front-End", desc: "Basic knowledge of HTML, CSS, and JavaScript for seamless handoff." },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">My Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-bold text-amber-600 mb-2">{skill.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}