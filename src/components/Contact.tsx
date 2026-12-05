import {
  Mail,
  MessageCircle,
  ExternalLink,
} from "lucide-react";

const contacts = [
  {
    title: "E-mail",
    description: "dev.fabiozatta@gmail.com",
    href: "mailto:dev.fabiozatta@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    title: "LinkedIn",
    description: "Meu perfil profissional",
    href: "https://www.linkedin.com/in/fabiozatta-dweb/",
    icon: ExternalLink,
    external: true,
  },
  {
    title: "GitHub",
    description: "Conheça meus projetos",
    href: "https://github.com/fisiofaz",
    icon: ExternalLink,
    external: true,
  },
  {
    title: "WhatsApp",
    description: "(55) 98406-1553",
    href: "https://wa.me/5555984061553",
    icon: MessageCircle,
    external: true,
  },
];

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
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.title}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                className="group rounded-2xl border border-slate-700 bg-slate-950 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400"
              >
                <div className="mb-5 flex items-center justify-between">
                  <Icon
                    size={28}
                    className="text-cyan-400 transition group-hover:scale-110"
                  />

                  <ExternalLink
                    size={18}
                    className="text-slate-500 transition group-hover:text-cyan-400"
                  />
                </div>

                <h3 className="mb-3 text-lg font-bold text-cyan-400">
                  {contact.title}
                </h3>

                <p className="break-all text-sm text-slate-300">
                  {contact.description}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
