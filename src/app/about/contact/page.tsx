export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <header className="max-w-4xl mx-auto p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Contact</h1>
        <nav className="space-x-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/about" className="hover:underline">About</a>
          <a href="/contact" className="hover:underline font-semibold">Contact</a>
        </nav>
      </header>

      <section className="max-w-4xl mx-auto p-6">
        <p className="text-gray-700 mb-4">
          Email: <a href="mailto:you@example.com" className="underline">you@example.com</a>
        </p>

        <form
          action="mailto:you@example.com"
          method="post"
          encType="text/plain"
          className="space-y-3 max-w-md"
        >
          <input name="name" placeholder="Your name" className="w-full p-2 border rounded" />
          <input name="email" placeholder="you@example.com" className="w-full p-2 border rounded" />
          <textarea name="message" rows={4} placeholder="Message" className="w-full p-2 border rounded" />
          <button type="submit" className="px-4 py-2 bg-black text-white rounded">Send</button>
        </form>
      </section>
    </main>
  );
}
