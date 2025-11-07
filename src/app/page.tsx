export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800">
      <header className="max-w-4xl mx-auto p-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">Asia's portfolio</h1>
        <nav className="space-x-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/about" className="hover:underline">About</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <section className="max-w-4xl mx-auto p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-3">Salam — Asia parus</h2>
          <p className="text-lg text-gray-600 mb-4">
            Ye mera simple aur clean portfolio hai — React + Tailwind par bana hua.
          </p>
          <div className="flex gap-3">
            <a href="/contact" className="px-4 py-2 bg-black text-white rounded-lg shadow">Contact Me</a>
            <a href="/about" className="px-4 py-2 border rounded-lg">About</a>
          </div>
        </div>

        <div className="flex-1">
          <img
            src="/asia.jpg"
            alt="profile"
            className="w-full rounded-2xl shadow-md object-cover max-h-72"
          />
        </div>
      </section>
    </main>
  );
}
