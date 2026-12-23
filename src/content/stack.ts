import type { Lang } from './site';

/** Tecnologias usadas: ícone (simple-icons), nome e onde foi usada. */
type Group = { name: string; items: [icon: string, name: string, use: string][] };

export const stack: Record<Lang, Group[]> = {
  pt: [
    { name: 'Linguagens', items: [
      ['siGo', 'Go', 'Consultas bancárias concorrentes e plataforma de leads'],
      ['siTypescript', 'TypeScript', 'Interfaces do Argon, do Corby e do Clube G9'],
      ['siPhp', 'PHP', 'APIs do Argon e do Corby'],
      ['siPython', 'Python', 'Modelo de aprovação, com CatBoost'],
    ] },
    { name: 'Backend', items: [
      ['siLaravel', 'Laravel', 'APIs, filas com Horizon e tempo real com Reverb'],
      ['siNodedotjs', 'Node.js', 'Renderização no servidor e ferramentas de build'],
      ['siOpentelemetry', 'OpenTelemetry', 'Rastreamento na plataforma de leads'],
    ] },
    { name: 'Dados e mensageria', items: [
      ['siPostgresql', 'PostgreSQL', 'Fila e tabelas particionadas da plataforma de leads'],
      ['siMariadb', 'MariaDB', 'Contas, propostas e extrato do Corby'],
      ['siMysql', 'MySQL', 'Consultas relacionais em sistemas internos'],
      ['siRedis', 'Redis', 'Filas, cache e travas'],
      ['siRabbitmq', 'RabbitMQ', 'Mensageria entre serviços'],
      ['siNatsdotio', 'NATS', 'Eventos com JetStream'],
    ] },
    { name: 'Frontend', items: [
      ['siNextdotjs', 'Next.js', 'Argon, Corby e Clube G9'],
      ['siReact', 'React', 'Painéis, simuladores e editor de fluxo'],
      ['siVuedotjs', 'Vue.js', 'Telas do CRM da NG Promotora'],
      ['siTailwindcss', 'Tailwind CSS', 'Estilos do Argon e do Clube G9'],
    ] },
    { name: 'Cloud e DevOps', items: [
      ['siDocker', 'Docker', 'Imagens, Compose e implantação com Swarm'],
      ['siAmazons3', 'Amazon S3', 'Backups imutáveis com Object Lock'],
      ['siLinux', 'Linux', 'Administração dos servidores de produção'],
      ['siTraefikproxy', 'Traefik', 'Roteamento e HTTPS dos serviços'],
      ['siGithubactions', 'GitHub Actions', 'Testes, tipos e auditoria de dependências'],
    ] },
  ],
  en: [
    { name: 'Languages', items: [
      ['siGo', 'Go', 'Concurrent bank queries and the lead platform'],
      ['siTypescript', 'TypeScript', 'Interfaces for Argon, Corby and Clube G9'],
      ['siPhp', 'PHP', 'Argon and Corby APIs'],
      ['siPython', 'Python', 'Approval model, with CatBoost'],
    ] },
    { name: 'Backend', items: [
      ['siLaravel', 'Laravel', 'APIs, queues with Horizon and real time with Reverb'],
      ['siNodedotjs', 'Node.js', 'Server rendering and build tooling'],
      ['siOpentelemetry', 'OpenTelemetry', 'Tracing on the lead platform'],
    ] },
    { name: 'Data & messaging', items: [
      ['siPostgresql', 'PostgreSQL', 'Queue and partitioned tables for the lead platform'],
      ['siMariadb', 'MariaDB', 'Corby accounts, proposals and ledger'],
      ['siMysql', 'MySQL', 'Relational queries in internal systems'],
      ['siRedis', 'Redis', 'Queues, cache and locks'],
      ['siRabbitmq', 'RabbitMQ', 'Messaging between services'],
      ['siNatsdotio', 'NATS', 'Events with JetStream'],
    ] },
    { name: 'Frontend', items: [
      ['siNextdotjs', 'Next.js', 'Argon, Corby and Clube G9'],
      ['siReact', 'React', 'Dashboards, simulators and flow editor'],
      ['siVuedotjs', 'Vue.js', 'NG Promotora CRM screens'],
      ['siTailwindcss', 'Tailwind CSS', 'Argon and Clube G9 styles'],
    ] },
    { name: 'Cloud & DevOps', items: [
      ['siDocker', 'Docker', 'Images, Compose and Swarm deployments'],
      ['siAmazons3', 'Amazon S3', 'Immutable backups with Object Lock'],
      ['siLinux', 'Linux', 'Production server administration'],
      ['siTraefikproxy', 'Traefik', 'Service routing and HTTPS'],
      ['siGithubactions', 'GitHub Actions', 'Tests, types and dependency audits'],
    ] },
  ],
};
