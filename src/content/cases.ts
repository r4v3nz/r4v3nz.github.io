import type { Lang } from './site';

export type Visual = 'corby' | 'clube' | 'curve' | 'argon' | 'leads';
export type Case = {
  slug: string;
  visual: Visual;
  alt: string;
  name: string;
  what: string;
  summary: string;
  status?: string;
  role: string;
  stack: string;
  link?: { href: string; label: string };
  context: string[];
  flow: [string, string][];
  decisions: { title: string; why: string; cost: string }[];
  result: string[];
};

const corby = { slug: 'corby', visual: 'corby', link: { href: 'https://corby.g9promotora.com.br', label: 'corby.g9promotora.com.br' } } as const;
const clube = { slug: 'clube-g9', visual: 'clube', link: { href: 'https://clube.g9promotora.com.br', label: 'clube.g9promotora.com.br' } } as const;
const model = { slug: 'approval-model', visual: 'curve' } as const;
const argon = { slug: 'argon', visual: 'argon' } as const;
const leads = { slug: 'lead-platform', visual: 'leads' } as const;

const pt: Case[] = [
  {
    ...corby,
    name: 'Corby',
    what: 'Plataforma por assinatura para vendedores de crédito',
    alt: 'Página inicial do Corby, com telas do aplicativo em três celulares',
    summary: 'Reúne em um aplicativo o que o vendedor hoje faz em vários portais de banco: consultar o cliente, simular, enviar a proposta e acompanhar a comissão.',
    role: 'Produto, design e desenvolvimento',
    stack: 'Laravel, Horizon, Redis, MariaDB, Next.js',
    context: [
      'Quem vende crédito costuma trabalhar com um acesso por banco e uma planilha para calcular quanto vai receber. O Corby coloca esse trabalho em um só lugar e cobra uma assinatura mensal.',
      'O sistema recebe pagamentos e mantém o saldo de comissão de cada vendedor. Por isso, o principal requisito é que nenhum valor seja creditado duas vezes, nem deixe de ser creditado.',
    ],
    flow: [['Pagamento', 'cobrança PIX criada'], ['Webhook', 'aviso guardado na fila'], ['Consulta', 'valor confirmado no gateway'], ['Extrato', 'lançamento único'], ['Conferência', 'saldo revisado todo dia']],
    decisions: [
      { title: 'O webhook avisa, mas não credita', why: 'Um aviso pode ser repetido, chegar fora de ordem ou ser forjado. A fila consulta o gateway, confirma o pagamento e o valor, e só então registra o crédito. A cada cinco minutos, uma rotina faz a mesma pergunta para as cobranças em aberto.', cost: 'Uma chamada externa a mais por pagamento e alguns instantes até o crédito aparecer.' },
      { title: 'Saldo como extrato, nunca como campo editável', why: 'Cada movimentação é uma linha nova, com referência única. Cancelamentos geram um lançamento negativo. Uma rotina diária compara os saldos com a soma do extrato e avisa se houver diferença.', cost: 'Mais escrita e uma ordem fixa de travas, que todo código novo precisa respeitar.' },
      { title: 'Dois gateways, escolhidos pela tarifa', why: 'O sistema calcula o custo de cada cobrança e tenta primeiro o gateway mais barato. Se ele falhar, a cobrança sai pelo outro.', cost: 'Duas integrações para manter, atrás de uma mesma interface.' },
      { title: 'CPF cifrado, com busca por hash', why: 'O número é gravado cifrado e um hash com chave permite localizar a conta e impedir cadastros repetidos. O corpo dos webhooks, que traz dados do pagador, também é cifrado.', cost: 'Não há busca por parte do número, e a perda da chave tornaria os dados ilegíveis.' },
    ],
    result: ['O fluxo de assinatura, consulta, simulação, proposta e saldo está implementado. Os testes automatizados cobrem os casos em que um erro custaria dinheiro: pagamento avisado duas vezes, toque duplo, saque repetido e venda cancelada depois do saque.'],
  },
  {
    ...clube,
    name: 'Clube G9',
    what: 'Programa de indicação da G9 Promotora',
    alt: 'Página inicial do Clube, com o saldo e o link de indicação do participante',
    summary: 'Cada participante recebe um link próprio, acompanha as indicações em um painel e solicita o saque do saldo via Pix.',
    status: 'Em produção',
    role: 'Interface, API e regras de saldo',
    stack: 'Next.js, TypeScript, Laravel',
    context: [
      'O programa paga por contrato fechado a partir de uma indicação. Para funcionar, precisa responder a três perguntas com segurança: de quem veio o cliente, quanto a pessoa tem a receber e se aquele valor já foi sacado.',
      'O público acessa quase sempre pelo celular, a partir de aplicativos como WhatsApp e Instagram.',
    ],
    flow: [['Link', 'código do participante'], ['Origem', 'canal identificado'], ['Atendimento', 'equipe da G9'], ['Contrato', 'valor no saldo'], ['Saque', 'pagamento via Pix']],
    decisions: [
      { title: 'Um saque por vez, garantido pelo banco de dados', why: 'O pedido trava o registro do participante, confere o saldo e reserva o valor na mesma transação. Uma restrição única impede dois saques em andamento, mesmo com dois toques simultâneos.', cost: 'Pedidos da mesma pessoa são processados em sequência.' },
      { title: 'Origem reconhecida sem configuração', why: 'Exigir um link diferente para cada rede geraria erros. O sistema identifica o canal pelos cabeçalhos do acesso e descarta as visitas automáticas, como a prévia de link do WhatsApp.', cost: 'Alguns aplicativos não informam o suficiente: o Instagram não diferencia bio, story e reels.' },
      { title: 'Dados do indicado mascarados no servidor', why: 'Quem indicou precisa reconhecer a indicação, mas não precisa do nome completo do cliente. O nome é cortado antes de chegar ao HTML.', cost: 'O participante pode precisar do suporte para diferenciar dois nomes parecidos.' },
    ],
    result: ['O programa está no ar, com cadastro, link, painel, relatório de origem, extrato e saque. A mesma base atende participantes individuais e influenciadores com rede própria.'],
  },
  {
    ...model,
    name: 'Modelo de aprovação',
    what: 'Aprendizado de máquina para priorizar consultas pagas',
    alt: 'Curva do modelo: consultando os 61% de clientes mais bem pontuados, encontram-se 99% das aprovações',
    summary: 'Estima a chance de aprovação antes da consulta ao banco, que é paga. No teste offline, manteve 99% das aprovações com 39% menos consultas.',
    status: 'Avaliado offline',
    role: 'Preparação dos dados, treinamento e avaliação',
    stack: 'Python, CatBoost, PostgreSQL',
    context: [
      'Cada consulta de crédito a um banco tem custo, e a maior parte termina em recusa. O objetivo do modelo é ordenar os clientes pela chance de aprovação, para consultar primeiro os mais promissores.',
      'A primeira versão tinha apenas um campo informativo e chegou a uma AUC ROC de 0,552, pouco acima do acaso. O avanço veio de rever os dados e a definição do que o modelo deveria prever, e não de trocar o algoritmo.',
    ],
    flow: [['Dados', 'decisões anteriores'], ['Limpeza', 'só o que se sabia antes'], ['Treino', '79.499 casos'], ['Calibração', '8.146 casos'], ['Teste', '5.807 casos']],
    decisions: [
      { title: 'Divisão por data, e não aleatória', why: 'O modelo aprende com um período e é avaliado no seguinte, como aconteceria no uso real. As informações posteriores à consulta ficam fora do treinamento.', cost: 'Menos dados disponíveis para treino e resultados mais conservadores.' },
      { title: 'Prever as regras do banco, e não a decisão final', why: 'Parte das recusas ocorre por falta de margem, algo que já se pode verificar sem modelo. Separar esses casos deixou o alvo mais claro.', cost: 'O resultado não equivale diretamente à taxa de aprovação final.' },
      { title: 'Treinar apenas onde o histórico é confiável', why: 'Os registros de clientes com mais de um emprego continham quase só aprovações, por causa da forma como foram coletados. O modelo aprendia essa distorção. O treinamento passou a usar os casos com um único vínculo.', cost: 'O desempenho com vários vínculos ainda precisa ser confirmado com dados novos.' },
    ],
    result: ['AUC ROC de 0,945 no teste temporal, com 5.807 clientes de vínculo único. No ponto que preserva 99% das aprovações, 39% das consultas seriam evitadas.', 'São resultados offline. O próximo passo é validar o modelo em um lote novo, em paralelo à operação, antes de usá-lo para decidir.'],
  },
  {
    ...argon,
    name: 'Argon',
    what: 'Sistema interno da NG Promotora',
    alt: 'Reconstrução da tela de simulação: cinco bancos consultados ao mesmo tempo, com respostas chegando em momentos diferentes',
    summary: 'Centraliza a operação comercial de crédito: simulação, digitação e acompanhamento de propostas em mais de dez integrações bancárias.',
    status: 'Em produção',
    role: 'Desenvolvimento em equipe, do código à infraestrutura',
    stack: 'Laravel, Octane, Horizon, Redis, Reverb, Next.js',
    context: [
      'Antes, cada simulação dependia de entrar no portal de um banco. O Argon consulta os bancos ao mesmo tempo, compara as ofertas e acompanha a proposta até o pagamento.',
      'Cada banco tem API, prazo e tipo de falha próprios. O sistema precisa continuar respondendo quando um deles fica lento ou sai do ar.',
    ],
    flow: [['Vendedor', 'solicita a simulação'], ['API', 'valida e responde'], ['Fila', 'separada por banco'], ['Workers', 'consultas em paralelo'], ['Tela', 'resultado em tempo real']],
    decisions: [
      { title: 'Filas separadas por banco', why: 'Com uma fila única, um banco lento ocuparia todos os workers. Com filas e limites próprios, o problema fica restrito àquela integração.', cost: 'Mais processos para dimensionar e acompanhar.' },
      { title: 'Resposta imediata e resultado por WebSocket', why: 'Uma consulta bancária pode levar mais tempo do que uma requisição HTTP deve durar. A API confirma o pedido, e a tela recebe cada resposta assim que ela chega.', cost: 'A interface precisa lidar com resultados parciais e reconexão.' },
      { title: 'Web, workers e agendador em serviços distintos', why: 'O mesmo código é implantado em três papéis, que escalam de forma independente. Um pico de simulações não disputa recursos com a navegação.', cost: 'Implantação mais complexa e atenção à compatibilidade entre versões durante a troca.' },
    ],
    result: ['As simulações, antes manuais, são 100% automatizadas em mais de dez bancos. O sistema processa milhares de propostas por mês e atende picos de cerca de 7 mil requisições por minuto.', 'No painel financeiro, o carregamento sob demanda de gráficos e relatórios reduziu o JavaScript inicial em 24%, de 511 para 388 kB.'],
  },
  {
    ...leads,
    name: 'Plataforma de leads',
    what: 'Sistema interno de entrada e qualificação',
    alt: 'Reconstrução do editor de fluxo: entrada do lead, regra, consulta, modelo e dois destinos possíveis',
    summary: 'Recebe leads por webhook e executa, para cada um, um fluxo configurável de regras e consultas. Projetada para 300 mil leads por dia.',
    status: 'Projeto interno',
    role: 'Arquitetura, backend e painel',
    stack: 'Go, PostgreSQL, Redis, Next.js, OpenTelemetry',
    context: [
      'A velocidade de resposta a um lead influencia diretamente a conversão. A plataforma recebe o contato, aplica as regras definidas pela operação e o encaminha ao canal adequado, sem intervenção manual.',
      'O volume projetado é de 300 mil leads por dia, ou cerca de 110 milhões por ano. A essa escala, o desafio está menos na escrita e mais no acúmulo de dados.',
    ],
    flow: [['Webhook', 'entrada do lead'], ['PostgreSQL', 'lead e tarefa gravados'], ['Worker', 'execução do fluxo'], ['Modelo', 'chance de aprovação'], ['Painel', 'acompanhamento ao vivo']],
    decisions: [
      { title: 'Fila no PostgreSQL, sem broker', why: 'A consulta externa leva de 200 a 2.000 ms. Um broker economizaria cerca de 5 ms e exigiria coordenar dois sistemas. Com SKIP LOCKED e LISTEN/NOTIFY, o lead e a tarefa são gravados na mesma transação.', cost: 'O banco concentra mais carga, o que exige acompanhar conexões e índices.' },
      { title: 'Partições mensais desde o início', why: 'Com o acúmulo, os índices deixariam de caber em memória em poucos meses. A partição limita o tamanho de cada índice e permite remover dados antigos descartando a tabela do mês.', cost: 'A chave de partição passa a fazer parte da chave primária e das consultas.' },
      { title: 'Um binário com dois papéis', why: 'API e worker compartilham quase todo o domínio. O mesmo binário assume um papel ou outro, com implantação e escala separadas.', cost: 'Uma alteração no domínio exige publicar os dois.' },
    ],
    result: ['O desenho prevê resposta ao webhook entre 20 e 50 ms e fluxo completo entre 1 e 3 segundos quando há uma consulta externa.', 'As decisões de arquitetura estão registradas em documentos com contexto, alternativas e consequências.'],
  },
];

const en: Case[] = [
  {
    ...corby,
    name: 'Corby',
    what: 'Subscription platform for credit sellers',
    alt: 'Corby home page, with application screens on three phones',
    summary: 'Brings into one app what sellers currently do across several bank portals: looking up customers, running simulations, sending proposals and tracking commissions.',
    role: 'Product, design and development',
    stack: 'Laravel, Horizon, Redis, MariaDB, Next.js',
    context: [
      'People who sell credit in Brazil usually work with one login per bank and a spreadsheet to calculate their earnings. Corby puts that work in one place and charges a monthly subscription.',
      'The system takes payments and keeps each seller’s commission balance. The main requirement is that no amount is ever credited twice, or missed.',
    ],
    flow: [['Payment', 'PIX charge created'], ['Webhook', 'notice stored in a queue'], ['Lookup', 'amount confirmed at the gateway'], ['Ledger', 'single entry'], ['Audit', 'balances checked daily']],
    decisions: [
      { title: 'Webhooks notify, they never credit', why: 'A notice can be repeated, arrive out of order or be forged. The queue asks the gateway, confirms the payment and the amount, and only then records the credit. Every five minutes, a job asks the same question about open charges.', cost: 'One extra external call per payment, and a short delay before the credit appears.' },
      { title: 'Balance as a ledger, never an editable field', why: 'Every movement is a new row with a unique reference. Cancellations create a negative entry. A daily job compares balances with the sum of the ledger and raises an alert on any difference.', cost: 'More writes, and a fixed lock order that all new code must follow.' },
      { title: 'Two gateways, chosen by fee', why: 'The system calculates the cost of each charge and tries the cheaper gateway first. If it fails, the charge goes through the other one.', cost: 'Two integrations to maintain, behind a single interface.' },
      { title: 'Encrypted taxpayer IDs, searched by hash', why: 'The number is stored encrypted, and a keyed hash makes it possible to find an account and block duplicate sign-ups. Webhook bodies, which carry payer data, are encrypted too.', cost: 'No partial search, and losing the key would make the data unreadable.' },
    ],
    result: ['Subscription, lookup, simulation, proposal and balance flows are implemented. Automated tests cover the cases where a mistake would cost money: a payment notified twice, a double tap, a repeated withdrawal and a sale cancelled after the withdrawal.'],
  },
  {
    ...clube,
    name: 'Clube G9',
    what: 'Referral program for G9 Promotora',
    alt: 'Clube home page, showing a member’s balance and referral link',
    summary: 'Each member gets a personal link, follows their referrals on a dashboard and requests withdrawals via Pix.',
    status: 'In production',
    role: 'Interface, API and balance rules',
    stack: 'Next.js, TypeScript, Laravel',
    context: [
      'The program pays for each contract signed through a referral. To work, it has to answer three questions reliably: who referred the customer, how much that person is owed, and whether that amount has already been withdrawn.',
      'Most visitors arrive on their phones, from apps such as WhatsApp and Instagram.',
    ],
    flow: [['Link', 'member’s code'], ['Source', 'channel identified'], ['Service', 'G9 team'], ['Contract', 'amount in the balance'], ['Withdrawal', 'paid via Pix']],
    decisions: [
      { title: 'One withdrawal at a time, enforced by the database', why: 'The request locks the member’s record, checks the balance and reserves the amount in the same transaction. A unique constraint prevents two open withdrawals, even with simultaneous taps.', cost: 'Requests from the same person are processed in sequence.' },
      { title: 'Traffic source detected with no setup', why: 'Requiring a different link for each network would lead to mistakes. The system identifies the channel from the request headers and discards automated visits, such as WhatsApp link previews.', cost: 'Some apps don’t share enough: Instagram does not distinguish bio, stories and reels.' },
      { title: 'Customer data masked on the server', why: 'Members need to recognize a referral, but they don’t need the customer’s full name. The name is truncated before it reaches the HTML.', cost: 'Members may need support to tell two similar names apart.' },
    ],
    result: ['The program is live, with sign-up, links, dashboard, source reports, ledger and withdrawals. The same base serves individual members and influencers with their own networks.'],
  },
  {
    ...model,
    name: 'Approval model',
    what: 'Machine learning to prioritize paid bank queries',
    alt: 'Model curve: querying the 61% highest-scored customers finds 99% of approvals',
    summary: 'Estimates the chance of approval before a paid bank query. In offline testing, it kept 99% of approvals with 39% fewer queries.',
    status: 'Evaluated offline',
    role: 'Data preparation, training and evaluation',
    stack: 'Python, CatBoost, PostgreSQL',
    context: [
      'Every credit query to a bank has a cost, and most end in rejection. The model ranks customers by their chance of approval, so the most promising ones are queried first.',
      'The first version had a single informative field and reached a ROC AUC of 0.552, barely above chance. Progress came from revisiting the data and the definition of what the model should predict, not from switching algorithms.',
    ],
    flow: [['Data', 'past decisions'], ['Cleaning', 'only what was known before'], ['Training', '79,499 cases'], ['Calibration', '8,146 cases'], ['Test', '5,807 cases']],
    decisions: [
      { title: 'Split by date, not at random', why: 'The model learns from one period and is evaluated on the next, as it would be in real use. Information that arrives after the query is kept out of training.', cost: 'Less data available for training, and more conservative results.' },
      { title: 'Predict the bank’s rules, not the final decision', why: 'Some rejections happen because the customer has no available margin, which can be checked without a model. Separating those cases made the target clearer.', cost: 'The result does not map directly to the final approval rate.' },
      { title: 'Train only where the history is reliable', why: 'Records of customers with more than one job contained almost only approvals, because of how they were collected. The model was learning that distortion. Training now uses cases with a single employment link.', cost: 'Performance with multiple jobs still has to be confirmed on new data.' },
    ],
    result: ['ROC AUC of 0.945 on the time-based test, with 5,807 single-job customers. At the point that preserves 99% of approvals, 39% of queries would be avoided.', 'These are offline results. The next step is to validate the model on a new batch, alongside the live operation, before using it to make decisions.'],
  },
  {
    ...argon,
    name: 'Argon',
    what: 'Internal system at NG Promotora',
    alt: 'Rebuilt simulation screen: five banks queried at once, with answers arriving at different times',
    summary: 'Centralizes the credit sales operation: simulating, submitting and tracking proposals across more than ten bank integrations.',
    status: 'In production',
    role: 'Team development, from code to infrastructure',
    stack: 'Laravel, Octane, Horizon, Redis, Reverb, Next.js',
    context: [
      'Each simulation used to mean logging in to a bank’s portal. Argon queries the banks at the same time, compares the offers and follows the proposal through to payment.',
      'Every bank has its own API, response time and failure modes. The system has to keep responding when one of them slows down or goes offline.',
    ],
    flow: [['Seller', 'requests a simulation'], ['API', 'validates and responds'], ['Queue', 'separate for each bank'], ['Workers', 'queries in parallel'], ['Screen', 'results in real time']],
    decisions: [
      { title: 'A separate queue for each bank', why: 'With a single queue, one slow bank would occupy every worker. With separate queues and limits, the problem stays within that integration.', cost: 'More processes to size and monitor.' },
      { title: 'Immediate response, results over WebSocket', why: 'A bank query can take longer than an HTTP request should last. The API confirms the request, and the screen receives each answer as it arrives.', cost: 'The interface has to handle partial results and reconnection.' },
      { title: 'Web, workers and scheduler as separate services', why: 'The same code is deployed in three roles that scale independently. A spike in simulations does not compete with page navigation for resources.', cost: 'More complex deployments, and versions must stay compatible during rollout.' },
    ],
    result: ['Simulations, once manual, are 100% automated across more than ten banks. The system processes thousands of proposals per month and handles peaks of about 7,000 requests per minute.', 'On the financial dashboard, loading charts and reports on demand cut initial JavaScript by 24%, from 511 to 388 kB.'],
  },
  {
    ...leads,
    name: 'Lead platform',
    what: 'Internal intake and qualification system',
    alt: 'Rebuilt flow editor: lead intake, rule, query, model and two possible destinations',
    summary: 'Receives leads by webhook and runs a configurable flow of rules and queries for each one. Designed for 300,000 leads per day.',
    status: 'Internal project',
    role: 'Architecture, backend and dashboard',
    stack: 'Go, PostgreSQL, Redis, Next.js, OpenTelemetry',
    context: [
      'How fast a lead gets an answer directly affects conversion. The platform receives the contact, applies the rules defined by the operations team and routes it to the right channel, with no manual step.',
      'The design volume is 300,000 leads per day, or about 110 million per year. At that scale, the challenge is less about writes and more about data growth.',
    ],
    flow: [['Webhook', 'lead received'], ['PostgreSQL', 'lead and job stored'], ['Worker', 'flow executed'], ['Model', 'chance of approval'], ['Dashboard', 'live monitoring']],
    decisions: [
      { title: 'Queue in PostgreSQL, no broker', why: 'The external query takes 200 to 2,000 ms. A broker would save about 5 ms and require coordinating two systems. With SKIP LOCKED and LISTEN/NOTIFY, the lead and its job are written in the same transaction.', cost: 'The database carries more load, so connections and indexes need monitoring.' },
      { title: 'Monthly partitions from day one', why: 'As data grows, indexes would stop fitting in memory within months. Partitioning caps the size of each index and lets old data be removed by dropping a month’s table.', cost: 'The partition key becomes part of the primary key and of the queries.' },
      { title: 'One binary, two roles', why: 'The API and the worker share almost the entire domain. The same binary takes on either role, with separate deployment and scaling.', cost: 'A change in the domain means releasing both.' },
    ],
    result: ['The design targets webhook responses between 20 and 50 ms, and a complete flow in 1 to 3 seconds when there is one external query.', 'Architecture decisions are recorded in documents with context, alternatives and consequences.'],
  },
];

export const cases: Record<Lang, Case[]> = { pt, en };
export const casePath = (lang: Lang, slug: string) => (lang === 'en' ? `/en/work/${slug}/` : `/projetos/${slug}/`);
