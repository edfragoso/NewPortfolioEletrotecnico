
export const portfolioData = {
  header: {
    initials: "EF",
    name: "EDNILSON FRAGOSO",
  },
  hero: {
    tag: "PROFISSIONAL DE ELETROTÉCNICA",
    title: "Experiência técnica aplicada à realidade industrial.",
    subtitle: "Comandos elétricos, força, controle e manutenção de máquinas e equipamentos.",
    imageDescription: "Fotografia profissional real do técnico junto ao painel elétrico",
    imageUrl: "/painel-eletrico.jpeg",
  },
  tabs: [
    { id: "trajetoria", label: "MINHA TRAJETÓRIA" },
    { id: "projetos", label: "PROJETOS TÉCNICOS" },
  ],
  specialties: {
    title: "Áreas de especialidade",
    items: [
      { id: "1", icon: "Zap", title: "Comandos elétricos" },
      { id: "2", icon: "Settings", title: "Manutenção industrial" },
      { id: "3", icon: "Workflow", title: "Força e controle" },
      { id: "4", icon: "Activity", title: "Diagnóstico técnico" },
    ],
  },
  experience: {
    title: "Experiência que faz a diferença.",
    years: "20+ anos",
    description: "Experiência profissional em elétrica e manutenção industrial.",
  },
  projects: {
    title: "Projetos Técnicos",
    subtitle: "Seleção de trabalhos realizados em ambiente industrial.",
    items: [
      {
        id: "p1",
        title: "Painel de Comando para Prensa Hidráulica",
        description: "Montagem completa de painel com CLP, botoeiras e sinalização de segurança.",
        imageUrl: "", // deixe vazio para placeholder
        tags: ["CLP", "Comandos", "Segurança"],
      },
      {
        id: "p2",
        title: "Modernização de Linha de Envase",
        description: "Substituição de sistema de partida direta por inversores de frequência.",
        imageUrl: "",
        tags: ["Inversores", "Automação"],
      },
      {
        id: "p3",
        title: "Manutenção Preventiva em Subestação",
        description: "Inspeção termográfica e ajuste de proteções em subestação de 500 kVA.",
        imageUrl: "",
        tags: ["Subestação", "Termografia"],
      },
      {
        id: "p4",
        title: "Diagrama Elétrico Unifilar",
        description: "Elaboração de diagrama unifilar completo para ampliação fabril.",
        imageUrl: "",
        tags: ["Diagramas", "Projeto"],
      },
    ],
  },
};