function Skills() {
  return (
    <section id="habilidades" className="bg-slate-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Conhecimentos técnicos
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Minhas habilidades
          </h2>

          <p className="text-lg leading-relaxed text-slate-300">
            Tecnologias e ferramentas que utilizo nos estudos e projetos de
            desenvolvimento Full Stack.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="mb-6 text-xl font-bold text-cyan-400">Back-end</h3>

            <ul className="space-y-3 text-slate-300">
              <li>Java</li>
              <li>Node.js</li>
              <li>Express</li>
              <li>Ruby</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="mb-6 text-xl font-bold text-cyan-400">Front-end</h3>

            <ul className="space-y-3 text-slate-300">
              <li>React</li>
              <li>TypeScript</li>
              <li>JavaScript</li>
              <li>HTML5</li>
              <li>CSS3</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="mb-6 text-xl font-bold text-cyan-400">
              Banco de dados e ferramentas
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>PostgreSQL</li>
              <li>Prisma</li>
              <li>Git</li>
              <li>GitHub</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="mb-6 text-xl font-bold text-cyan-400">Salesforce</h3>

            <ul className="space-y-3 text-slate-300">
              <li>Desenvolvimento Salesforce</li>
              <li>Formação pela Corporação Salesforce</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
