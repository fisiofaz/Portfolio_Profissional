function Projects() {
  return (
    <section id="projetos" className="bg-slate-900 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Meu trabalho na prática
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Projetos em destaque
          </h2>

          <p className="text-lg leading-relaxed text-slate-300">
            Conheça alguns projetos que desenvolvi durante minha trajetória na
            área de tecnologia, aplicando conhecimentos de desenvolvimento
            Front-end e Back-end.
          </p>
        </div>

        <div className="grid gap-8">
          <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
            <img
              src="/images/projects/cleanstock-dashboard.png"
              alt="Dashboard do sistema CleanStock"
              className="aspect-video w-full border-b border-slate-700 bg-slate-900 object-contain"
            />
            <div className="p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-white">CleanStock</h3>

                <span className="rounded-full bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-400">
                  Full Stack
                </span>
              </div>

              <p className="mb-6 leading-relaxed text-slate-300">
                Sistema web de gerenciamento de estoque de materiais de limpeza,
                desenvolvido para controlar produtos, categorias, fornecedores,
                compras e movimentações. Possui dashboard, relatórios e controle
                de acesso por perfil de usuário.
              </p>

              <div className="mb-8">
                <h4 className="mb-3 font-semibold text-white">
                  Tecnologias utilizadas
                </h4>

                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "Tailwind CSS",
                    "Node.js",
                    "Express",
                    "Prisma",
                    "PostgreSQL",
                    "JWT",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/fisiofaz/CleanStock"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Ver código no GitHub
                </a>

                <a
                  href="https://clean-stock-fawn.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-600 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  Ver demonstração
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
            <img
              src="/images/projects/gtp-dashboard.png"
              alt="Tela principal do sistema GTP — Gestão de Territórios e Publicações"
              className="aspect-video w-full border-b border-slate-700 bg-slate-900 object-contain"
            />
            <div className="p-8 gap-10 ">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-white">
                  GTP — Gestão de Territórios e Publicações
                </h3>

                <span className="rounded-full bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-400">
                  Full Stack
                </span>
              </div>

              <p className="mb-6 leading-relaxed text-slate-300">
                Sistema web completo de alta performance desenvolvido para
                otimizar e automatizar a gestão administrativa de congregações,
                focado no controle rigoroso de territórios geográficos,
                inventário de publicações e fluxo de pedidos para Betel.
              </p>

              <div className="mb-8">
                <h4 className="mb-3 font-semibold text-white">
                  Tecnologias utilizadas
                </h4>

                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "Tailwind CSS",
                    "Java",
                    "Spring Boot",
                    "Spring Security",
                    "Flyway",
                    "PostgreSQL",
                    "JWT",
                    "Docker",
                    "Axios",
                    "Leaflet & OpenStreetMap",
                    "Sanner",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/fisiofaz/GPT"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Ver código no GitHub
                </a>

                <a
                  href="https://sitema-gpt.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-600 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  Ver demonstração
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
            <img
              src="/images/projects/colih-dashboard.png"
              alt="Tela principal do sistema COLIH Gestão"
              className="aspect-video w-full border-b border-slate-700 bg-slate-900 object-contain"
            />
            <div className="p-8 gap-10 ">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-white">COLIH Gestão</h3>

                <span className="rounded-full bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-400">
                  Full Stack
                </span>
              </div>

              <p className="mb-6 leading-relaxed text-slate-300">
                Sistema de gerenciamento de informações para a Comissão de
                Ligação com Hospitais (Centro Oeste Gaúcha). O objetivo é
                facilitar o cadastro, busca e atualização de dados de médicos
                cooperadores e membros da equipe.
              </p>

              <div className="mb-8">
                <h4 className="mb-3 font-semibold text-white">
                  Tecnologias utilizadas
                </h4>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Prisma",
                    "Flyway",
                    "PostgreSQL",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/fisiofaz/colih-gestao"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Ver código no GitHub
                </a>

                <a
                  href="https://colih-gestao.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-600 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  Ver demonstração
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
