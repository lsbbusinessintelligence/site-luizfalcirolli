import { motion } from "framer-motion";
import { Zap, Settings, Lightbulb, ShieldAlert, Workflow, Factory } from "lucide-react";

const services = [
  {
    icon: Factory,
    title: "Infraestrutura Elétrica Industrial",
    desc: "Execução de infraestrutura elétrica industrial com planejamento técnico, segurança e padrão profissional.",
  },
  {
    icon: Settings,
    title: "Eletrocalhas e Eletrodutos",
    desc: "Montagem de eletrocalhas, eletrodutos e organização de rotas de cabos para ambientes industriais.",
  },
  {
    icon: Lightbulb,
    title: "Iluminação Industrial",
    desc: "Instalação e adequação de iluminação industrial para áreas produtivas, técnicas e de circulação.",
  },
  {
    icon: Workflow,
    title: "Comandos Elétricos e Máquinas",
    desc: "Interligação, ajustes e suporte em comandos elétricos e máquinas, com foco em confiabilidade operacional.",
  },
  {
    icon: ShieldAlert,
    title: "Manutenção Elétrica Industrial",
    desc: "Manutenção preventiva e corretiva em sistemas elétricos industriais para reduzir falhas e paradas.",
  },
  {
    icon: Zap,
    title: "Instalações Elétricas em Geral",
    desc: "Serviços elétricos para indústrias, comércios e residências, sempre com qualidade e segurança.",
  },
];

const ServicosSection = () => (
  <section id="servicos" className="py-20 md:py-28 bg-background scroll-mt-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Nossos <span className="text-gradient">Serviços</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          Soluções elétricas completas para indústria, comércio e residência com segurança e qualidade técnica.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 rounded-xl bg-card border border-border card-hover work-accent relative group"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 relative">
              <service.icon className="w-6 h-6 text-accent relative z-10" />
              <div className="absolute inset-0 bg-accent/20 blur-md rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
            <p className="text-muted-foreground text-sm">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicosSection;