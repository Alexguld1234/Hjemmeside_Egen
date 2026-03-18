export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Navigation */}
      <nav className="border-b border-zinc-800">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">MyWebsite</span>
          <div className="flex gap-6 text-sm text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="text-5xl font-bold tracking-tight">
          Hi, I&apos;m <span className="text-blue-400">Your Name</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-zinc-400 leading-relaxed">
          Welcome to my website. I build things for the web and love learning new
          technologies.
        </p>
      </section>

      {/* About */}
      <section id="about" className="border-t border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-semibold mb-4">About</h2>
          <p className="max-w-2xl text-zinc-400 leading-relaxed">
            I&apos;m a student at DTU passionate about technology and software
            development. This is my personal website where I share my projects
            and interests.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-semibold mb-8">Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Project One",
                description: "A brief description of your first project.",
              },
              {
                title: "Project Two",
                description: "A brief description of your second project.",
              },
              {
                title: "Project Three",
                description: "A brief description of your third project.",
              },
            ].map((project) => (
              <div
                key={project.title}
                className="rounded-lg border border-zinc-800 p-6 hover:border-zinc-600 transition-colors"
              >
                <h3 className="font-medium mb-2">{project.title}</h3>
                <p className="text-sm text-zinc-400">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="text-zinc-400">
            Reach me at{" "}
            <a
              href="mailto:your@email.com"
              className="text-blue-400 hover:underline"
            >
              your@email.com
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-6 text-center text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} MyWebsite. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
