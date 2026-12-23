import type { Lang } from './site';

/** Conteúdo do currículo em PDF. Gere os arquivos com `npm run cv`. */
export type Resume = {
  headline: string; place: string; sections: Record<'profile' | 'experience' | 'projects' | 'skills' | 'education', string>;
  profile: string;
  jobs: { role: string; when: string; items: string[] }[];
  projects: [string, string][];
  skills: [string, string][];
  education: string[];
};

export const resume: Record<Lang, Resume> = {
  en: {
    headline: 'Software Engineer | Full-Stack, Backend & Cloud | Information Security',
    place: 'Ourinhos, São Paulo, Brazil | Remote',
    sections: { profile: 'Profile', experience: 'Professional experience', projects: 'Selected projects', skills: 'Technical skills', education: 'Education & languages' },
    profile: 'Software engineer who designs, builds and operates production systems, from business requirements to deployment and monitoring. I work mainly with Go, TypeScript, PHP and Python across backend, frontend, infrastructure and machine learning. I studied Information Security and apply that knowledge to what I build.',
    jobs: [
      { role: 'Software Engineer | NG Promotora', when: 'Jan 2026 – Present', items: [
        'Operate systems handling peaks of 7,000 requests per minute, using Go for concurrent banking API calls and replicated services for load distribution.',
        'Moved long-running tasks to Redis queues with Laravel Horizon, one per bank, so a slow bank does not hold up the others.',
        'Trained a CatBoost model to prioritize paid bank queries, reaching a ROC AUC of 0.945 on a time-based offline test with 5,807 cases. At the point that keeps 99% of approvals, 39% of queries would be avoided.',
        'Reduced initial dashboard JavaScript by 24% (511 to 388 kB) through on-demand loading of charts and reports in Next.js.',
        'Apply security practices to systems handling personal data and payments: encrypted taxpayer IDs, one-time 2FA codes, HMAC-signed webhooks and rate limiting.',
        'Manage Docker Swarm deployments and automated, immutable Amazon S3 backups with Object Lock.' ] },
      { role: 'Full-Stack Developer | NG Promotora', when: 'Jan 2025 – Dec 2025', items: [
        'Integrated more than ten banks into Argon, an internal CRM that processes thousands of proposals per month, using Laravel, Next.js and Vue.js. Credit simulations went from manual to 100% automated.',
        'Automated WhatsApp customer workflows based on simulation results, including authorization requests.',
        'Built dashboards separating simulated and contracted amounts and eliminating duplicate simulations.' ] },
      { role: 'Software Developer | NG Promotora', when: 'Feb 2024 – Dec 2024', items: ['Built Laravel and Vue.js features, integrated REST APIs and wrote relational database queries for internal systems.'] },
      { role: 'Web Development Intern | NG Promotora', when: 'Mar 2023 – Jan 2024', items: ['Implemented internal application screens and forms and connected them to backend services.'] },
    ],
    projects: [
      ['Corby (corby.g9promotora.com.br)', 'Subscription platform for credit sellers. Balances are a ledger and payments are confirmed at the gateway; automated tests cover duplicate payments, withdrawals and reversals. Laravel, Redis, Next.js.'],
      ['Clube G9 (clube.g9promotora.com.br)', 'Referral program with traffic source detection, ledger and Pix withdrawals. Next.js, TypeScript, Laravel.'],
    ],
    skills: [
      ['Languages', 'Go, PHP, TypeScript, JavaScript, Python, SQL'],
      ['Backend', 'Laravel, Node.js, REST APIs, webhooks, workers, concurrency'],
      ['Data & messaging', 'PostgreSQL, MySQL, MariaDB, Redis, RabbitMQ, NATS JetStream'],
      ['Security', 'Data encryption, TOTP, HMAC, access control, rate limiting, immutable backups'],
      ['Cloud & DevOps', 'AWS S3, Docker, Compose, Swarm, Linux, Traefik, CI/CD'],
      ['Frontend & ML', 'Next.js, React, Vue.js, CatBoost, supervised classification, time-based validation'],
    ],
    education: ['Technology Degree in Information Security | FATEC Ourinhos, Brazil (2019–2023)', 'Portuguese: Native | English: C1 (EF SET)'],
  },
  pt: {
    headline: 'Engenheiro de Software | Full-Stack, Backend e Cloud | Segurança da Informação',
    place: 'Ourinhos, SP | Remoto',
    sections: { profile: 'Perfil', experience: 'Experiência profissional', projects: 'Projetos selecionados', skills: 'Competências técnicas', education: 'Formação e idiomas' },
    profile: 'Engenheiro de software. Projeto, desenvolvo e opero sistemas em produção, do requisito de negócio à implantação e ao monitoramento. Trabalho principalmente com Go, TypeScript, PHP e Python, em backend, frontend, infraestrutura e aprendizado de máquina. Cursei Segurança da Informação e aplico esse conhecimento no que desenvolvo.',
    jobs: [
      { role: 'Engenheiro de Software | NG Promotora', when: 'jan. 2026 – atual', items: [
        'Opero sistemas com picos de 7 mil requisições por minuto, com Go para chamadas concorrentes a APIs bancárias e serviços replicados para distribuir a carga.',
        'Transferi tarefas demoradas para filas Redis com Laravel Horizon, separadas por banco, para que a lentidão de um não afete os demais.',
        'Treinei um modelo CatBoost para priorizar consultas pagas a bancos, com AUC ROC de 0,945 em teste offline temporal com 5.807 casos. No ponto que mantém 99% das aprovações, 39% das consultas seriam evitadas.',
        'Reduzi em 24% o JavaScript inicial de um painel (de 511 para 388 kB), com carregamento sob demanda de gráficos e relatórios em Next.js.',
        'Aplico práticas de segurança em sistemas com dados pessoais e pagamentos: CPF cifrado, segundo fator com código de uso único, webhooks com assinatura HMAC e limite de tentativas.',
        'Administro implantações com Docker Swarm e backups automatizados e imutáveis no Amazon S3 com Object Lock.' ] },
      { role: 'Desenvolvedor Full-Stack | NG Promotora', when: 'jan. 2025 – dez. 2025', items: [
        'Integrei mais de dez bancos ao Argon, CRM interno que processa milhares de propostas por mês, com Laravel, Next.js e Vue.js. As simulações de crédito, antes manuais, passaram a ser 100% automatizadas.',
        'Automatizei fluxos de atendimento via WhatsApp conforme o resultado das simulações, incluindo pedidos de autorização.',
        'Desenvolvi painéis que separam valores simulados de contratados e eliminam simulações duplicadas.' ] },
      { role: 'Desenvolvedor de Software | NG Promotora', when: 'fev. 2024 – dez. 2024', items: ['Desenvolvi funcionalidades em Laravel e Vue.js, integrei APIs REST e escrevi consultas a bancos relacionais para sistemas internos.'] },
      { role: 'Estagiário em Desenvolvimento Web | NG Promotora', when: 'mar. 2023 – jan. 2024', items: ['Implementei telas e formulários de aplicações internas e os conectei aos serviços de backend.'] },
    ],
    projects: [
      ['Corby (corby.g9promotora.com.br)', 'Plataforma por assinatura para vendedores de crédito. O saldo é um extrato e o pagamento é confirmado no gateway; testes automatizados cobrem pagamento repetido, saque e estorno. Laravel, Redis, Next.js.'],
      ['Clube G9 (clube.g9promotora.com.br)', 'Programa de indicação com identificação de origem, extrato e saque via Pix. Next.js, TypeScript, Laravel.'],
    ],
    skills: [
      ['Linguagens', 'Go, PHP, TypeScript, JavaScript, Python, SQL'],
      ['Backend', 'Laravel, Node.js, APIs REST, webhooks, workers, concorrência'],
      ['Dados e mensageria', 'PostgreSQL, MySQL, MariaDB, Redis, RabbitMQ, NATS JetStream'],
      ['Segurança', 'Criptografia de dados, TOTP, HMAC, controle de acesso, limite de tentativas, backups imutáveis'],
      ['Cloud e DevOps', 'AWS S3, Docker, Compose, Swarm, Linux, Traefik, CI/CD'],
      ['Frontend e ML', 'Next.js, React, Vue.js, CatBoost, classificação supervisionada, validação temporal'],
    ],
    education: ['Tecnólogo em Segurança da Informação | FATEC Ourinhos (2019–2023)', 'Português: nativo | Inglês: C1 (EF SET)'],
  },
};
