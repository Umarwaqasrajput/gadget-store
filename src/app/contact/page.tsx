export default function ContactPage() {
  return (
    <section className="max-w-2xl">
      <h2 className="text-2xl font-bold gradient-text mb-4">Contact Us</h2>
      <div className="glass p-6 rounded-2xl">
        <form className="flex flex-col gap-4">
          <input placeholder="Your name" className="p-3 rounded bg-black/40 border border-white/6 text-white" />
          <input placeholder="Email" className="p-3 rounded bg-black/40 border border-white/6 text-white" />
          <textarea placeholder="Message" rows={5} className="p-3 rounded bg-black/40 border border-white/6 text-white" />
          <button className="px-4 py-2 rounded bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold">Send Message</button>
        </form>
      </div>
    </section>
  );
}
