import { ArrowDown, Mail } from "lucide-react";

function App() {
  return (
    <main id="inicio" className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#inicio" className="text-xl font-bold">
            Fábio<span className="text-cyan-400">.</span>
          </a>

          <a
            href="https://github.com/fisiofaz"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition hover:text-cyan-400"
          >
            <span className="text-lg font-bold">GH</span>
          </a>
        </div>
      </header>

      <section className="mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-20">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Desenvolvedor Full Stack
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
            Olá, eu sou
            <span className="mt-2 block text-cyan-400">Fábio André Zatta.</span>
          </h1>

          <h2 className="mt-8 text-2xl font-semibold text-slate-300 sm:text-3xl">
            Transformando ideias em soluções web.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Desenvolvedor com foco em aplicações Full Stack, utilizando Java,
            Node.js, React e TypeScript para construir soluções web completas,
            modernas e funcionais.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Conheça meus projetos
              <ArrowDown size={18} />
            </a>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Mail size={18} />
              Entre em contato
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
