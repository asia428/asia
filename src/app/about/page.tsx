export default function About() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <header className="max-w-4xl mx-auto p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">About Me</h1>
        <nav className="space-x-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/about" className="hover:underline font-semibold">About</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <section className="max-w-4xl mx-auto p-6">
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Main Asif hoon — student aur web developer. Mujhe React, Next.js aur Tailwind pasand hai.
          Yeh portfolio mera simple design aur basic coding ka example hai.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 border rounded text-center">HTML</div>
          <div className="p-3 border rounded text-center">Tailwind CSS</div>
          <div className="p-3 border rounded text-center">React / Next.js</div>
        </div>
      </section>
    </main>
  );
}
