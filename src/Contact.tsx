export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <section id="contact" className="bg-slate-900 text-white py-16 px-8">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">Name:</label>
            <input 
              type="text" 
              id="name" 
              required 
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500" 
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Email:</label>
            <input 
              type="email" 
              id="email" 
              required 
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500" 
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1">Message:</label>
            <textarea 
              id="message" 
              rows={5} 
              required 
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}