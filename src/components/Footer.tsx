function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
        <div>
          <h3 className="text-lg font-bold">Fábio André Zatta</h3>

          <p className="text-sm text-slate-400">Desenvolvedor Full Stack</p>
        </div>

        <p className="text-sm text-slate-400">
          © {currentYear} Fábio André Zatta. Todos os direitos reservados.
        </p>

        <div className="flex gap-5">
          <a
            href="https://github.com/fisiofaz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-300 transition hover:text-cyan-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/fabiozatta-dweb/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-300 transition hover:text-cyan-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
