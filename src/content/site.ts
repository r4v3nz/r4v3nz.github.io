export type Lang = 'pt' | 'en';

const links = {
  github: 'https://github.com/r4v3nz',
  linkedin: 'https://www.linkedin.com/in/viniciusrodriguesjose/',
  tryhackme: 'https://tryhackme.com/p/r4v3nz',
  email: 'vinicius.rjose@outlook.com',
};

const pt = {
  lang: 'pt-BR',
  other: { href: '/en/', label: 'English', lang: 'en' },
  title: 'Vinicius Rodrigues (r4v3nz), engenheiro de software',
  description:
    'Engenheiro de software full-stack, com foco em backend, cloud e segurança da informação. Go, TypeScript, PHP e Python, da arquitetura à operação em produção.',
  skip: 'Ir para o conteúdo',
  nav: [
    ['#projetos', 'Projetos'],
    ['#seguranca', 'Segurança'],
    ['#carreira', 'Carreira'],
    ['#tecnologias', 'Tecnologias'],
    ['#contato', 'Contato'],
  ],
  hero: {
    lines: ['Vinicius Rodrigues,', 'engenheiro de software.'],
    lead: 'Levo sistemas da ideia à produção: produto, backend, frontend, infraestrutura e aprendizado de máquina. Cursei Segurança da Informação e trabalho principalmente com Go, TypeScript, PHP e Python.',
  },
  facts: [
    ['7 mil', 'requisições por minuto nos horários de pico das aplicações que opero'],
    ['300 mil', 'leads por dia é a capacidade projetada da plataforma que desenvolvi'],
    ['−24%', 'de JavaScript na abertura de um painel financeiro, de 511 para 388 kB'],
  ],
  cta: { cv: 'Baixar currículo', cvFile: '/Vinicius_Rodrigues_PT.pdf', email: 'Enviar e-mail' },
  work: 'Projetos',
  labels: {
    open: 'Ver estudo de caso', context: 'Contexto', flow: 'Como funciona', decisions: 'Decisões técnicas', cost: 'Custo',
    result: 'Resultado', stack: 'Tecnologias', role: 'Atuação', status: 'Situação', next: 'Próximo projeto', back: 'Todos os projetos', fake: 'Tela reconstruída com dados fictícios',
  },
  security: {
    title: 'Segurança da Informação',
    lead: 'Cursei Segurança da Informação na FATEC Ourinhos e aplico esse conhecimento nos sistemas que desenvolvo, que lidam com dados pessoais, pagamentos e acesso a bancos.',
    link: 'Perfil no TryHackMe',
    alt: 'Registro fictício em que nome, CPF e e-mail são cobertos por blocos, como dados cifrados',
    record: [['Nome', 'Marina Teste'], ['CPF', '000.000.000-00'], ['E-mail', 'marina@exemplo.com']],
    items: [
      ['Dados pessoais cifrados', 'O CPF é gravado cifrado. A busca usa um hash, e o número não aparece em logs nem em respostas da API.'],
      ['Autenticação', 'Segundo fator com código de uso único, limite de tentativas e recusa de senhas que já vazaram em outros serviços.'],
      ['Webhooks', 'Assinatura HMAC conferida na entrada e pagamento confirmado no gateway antes de qualquer crédito.'],
      ['Backups', 'Cópias automáticas no Amazon S3 com Object Lock, que impede alteração e exclusão durante a retenção.'],
    ],
  },
  careerTitle: 'Carreira',
  careerLead: 'Na NG Promotora desde 2023, de estagiário a engenheiro de software.',
  career: [
    { when: 'jan. 2026 até hoje', role: 'Software Engineer', text: 'Serviços em Go para chamadas concorrentes a APIs bancárias, filas com Redis e Laravel Horizon, modelo de priorização de consultas pagas, implantação com Docker Swarm e backups no Amazon S3 com Object Lock.' },
    { when: 'jan. 2025 a dez. 2025', role: 'Full-Stack Developer', text: 'Integração de APIs bancárias ao CRM com Laravel, Next.js e Vue.js. Automação do atendimento via WhatsApp conforme o resultado das simulações e painéis que separam valores simulados de contratados.' },
    { when: 'fev. 2024 a dez. 2024', role: 'Software Developer', text: 'Funcionalidades em Laravel e Vue.js, integração de APIs REST e consultas a bancos de dados relacionais para sistemas internos.' },
    { when: 'mar. 2023 a jan. 2024', role: 'Estagiário em desenvolvimento web', text: 'Telas e formulários de aplicações internas, conectados aos serviços de backend.' },
  ],
  commits: { title: 'Commits no último ano', alt: 'Cobrinha percorrendo o calendário de commits do último ano', link: 'Ver perfil no GitHub' },
  skillsTitle: 'Tecnologias',
  skills: [
    ['Formação', 'Tecnólogo em Segurança da Informação, FATEC Ourinhos (2019–2023)'],
    ['Inglês', 'Avançado, C1 pelo EF SET'],
  ],
  contact: { title: 'Contato', text: 'Ourinhos, SP. Trabalho remoto.' },
  links,
};

const en: typeof pt = {
  lang: 'en',
  other: { href: '/', label: 'Português', lang: 'pt-BR' },
  title: 'Vinicius Rodrigues (r4v3nz), software engineer',
  description:
    'Full-stack software engineer focused on backend, cloud and information security. Go, TypeScript, PHP and Python, from architecture to production.',
  skip: 'Skip to content',
  nav: [
    ['#projetos', 'Work'],
    ['#seguranca', 'Security'],
    ['#carreira', 'Career'],
    ['#tecnologias', 'Technologies'],
    ['#contato', 'Contact'],
  ],
  hero: {
    lines: ['Vinicius Rodrigues,', 'software engineer.'],
    lead: 'I take systems from idea to production: product, backend, frontend, infrastructure and machine learning. I studied Information Security and work mainly with Go, TypeScript, PHP and Python.',
  },
  facts: [
    ['7,000', 'requests per minute at peak in the applications I operate'],
    ['300,000', 'leads per day is the design capacity of the platform I developed'],
    ['−24%', 'JavaScript on the first load of a financial dashboard, from 511 to 388 kB'],
  ],
  cta: { cv: 'Download resume', cvFile: '/Vinicius_Rodrigues_EN.pdf', email: 'Send an email' },
  work: 'Work',
  labels: {
    open: 'Read case study', context: 'Context', flow: 'How it works', decisions: 'Technical decisions', cost: 'Trade-off',
    result: 'Outcome', stack: 'Technologies', role: 'Role', status: 'Status', next: 'Next project', back: 'All work', fake: 'Rebuilt screen with fictional data',
  },
  security: {
    title: 'Information Security',
    lead: 'I studied Information Security at FATEC Ourinhos and apply that knowledge to the systems I build, which handle personal data, payments and access to banks.',
    link: 'TryHackMe profile',
    alt: 'Fictional record in which name, taxpayer ID and email are covered by blocks, like encrypted data',
    record: [['Name', 'Marina Test'], ['Taxpayer ID', '000.000.000-00'], ['Email', 'marina@example.com']],
    items: [
      ['Encrypted personal data', 'Taxpayer IDs are stored encrypted. Lookups use a hash, and the number never appears in logs or API responses.'],
      ['Authentication', 'Second factor with single-use codes, attempt limits and rejection of passwords already leaked by other services.'],
      ['Webhooks', 'HMAC signature checked on arrival, and payment confirmed at the gateway before anything is credited.'],
      ['Backups', 'Automated copies on Amazon S3 with Object Lock, which prevents changes and deletion during retention.'],
    ],
  },
  careerTitle: 'Career',
  careerLead: 'At NG Promotora since 2023, from intern to software engineer.',
  career: [
    { when: 'Jan 2026 – Present', role: 'Software Engineer', text: 'Go services for concurrent banking API calls, Redis queues with Laravel Horizon, a model that prioritizes paid bank queries, Docker Swarm deployments and Amazon S3 backups with Object Lock.' },
    { when: 'Jan 2025 – Dec 2025', role: 'Full-Stack Developer', text: 'Integrated banking APIs into a CRM using Laravel, Next.js and Vue.js. Automated WhatsApp workflows based on simulation results and built dashboards separating simulated from contracted amounts.' },
    { when: 'Feb 2024 – Dec 2024', role: 'Software Developer', text: 'Built Laravel and Vue.js features, integrated REST APIs and wrote relational database queries for internal systems.' },
    { when: 'Mar 2023 – Jan 2024', role: 'Web Development Intern', text: 'Implemented internal application screens and forms and connected them to backend services.' },
  ],
  commits: { title: 'Commits over the past year', alt: 'Snake moving through the commit calendar of the past year', link: 'View GitHub profile' },
  skillsTitle: 'Technologies',
  skills: [
    ['Education', 'Technology Degree in Information Security, FATEC Ourinhos (2019–2023)'],
    ['English', 'Advanced, C1 on EF SET'],
  ],
  contact: { title: 'Contact', text: 'Ourinhos, Brazil. Working remotely.' },
  links,
};

export const content: Record<Lang, typeof pt> = { pt, en };
