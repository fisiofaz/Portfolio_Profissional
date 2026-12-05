function Contact() {
  return (
    <section id="contato" className="bg-slate-900 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Vamos conversar
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Entre em contato
          </h2>

          <p className="text-lg leading-relaxed text-slate-300">
            Estou aberto a oportunidades profissionais, novos desafios e
            conexões na área de tecnologia. Será um prazer conversar com você!
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="mailto:dev.fabiozatta@gmail.com"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-cyan-400"
          >
            <h3 className="mb-3 text-lg font-bold text-cyan-400">E-mail</h3>
            <p className="break-all text-sm text-slate-300">
              dev.fabiozatta@gmail.com
            </p>
          </a>

          <a
            href="https://www.linkedin.com/in/fabiozatta-dweb/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-cyan-400"
          >
            <h3 className="mb-3 text-lg font-bold text-cyan-400">LinkedIn</h3>
            <p className="text-sm text-slate-300">Meu perfil profissional</p>
          </a>

          <a
            href="https://github.com/fisiofaz"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-cyan-400"
          >
            <h3 className="mb-3 text-lg font-bold text-cyan-400">GitHub</h3>
            <p className="text-sm text-slate-300">Conheça meus projetos</p>
          </a>

          <a
            href="https://wa.me/5555984061553"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-cyan-400"
          >
            <h3 className="mb-3 text-lg font-bold text-cyan-400">WhatsApp</h3>
            <p className="text-sm text-slate-300">(55) 98406-1553</p>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
