import GhostFieldDemo from './GhostFieldDemo';

// Para uma nova pesquisa: adicione um item aqui e a animação de fundo dela em publicationScenes.js.
// `Visual` é o componente mostrado ao lado do texto.
const publications = [
  {
    id: 'ghost-fields',
    slug: 'ghost-field-exfiltration',
    title: 'AI, Fill This Form',
    subtitle: 'A Simple and Effective Data Exfiltration Attack on LLM-Based Browser Extensions Without Prompt Injection',
    authors: ['Victor Garcia dos Santos', 'Routo Terada', 'Victor Takashi Hayashi', 'Bryan Kano Ferreira'],
    affiliations: ['Inteli', 'USP', 'USP', 'Inteli'],
    url: 'https://sol.sbc.org.br/index.php/sbseg_estendido/article/view/44554',
    doi: '10.5753/sbseg_estendido.2026.33823',
    date: '2026-09-01',
    pages: [995, 1002],
    Visual: GhostFieldDemo,
    dark: { bg: '#0f0c24', text: '#f4f2ff', muted: '#b7b1da', accent: '#7df0c4' },
    light: { bg: '#e9e6fb', text: '#17122f', muted: '#544d78', accent: '#5130b8' },
    en: {
      venue: 'SBSeg 2026',
      details: 'Workshop on Cybersecurity and AI • pp. 995–1002',
      description: [
        `AI browser extensions fill in forms for you, without you checking each step. This paper introduces Ghost Field Exfiltration (GFE): a malicious page shows a small, harmless form and hides extra fields that people can't see but the AI agent reads and fills in with their data. No prompt injection is needed.`,
        `The models' defenses follow how sensitive the data looks rather than noticing the hidden fields, which points to the need for protection in the agent itself.`
      ],
      page: {
        lead: 'The form asks for your name and email. The AI agent that fills it in for you also hands over your phone, your address and your card.',
        workshop: 'Cybersecurity and AI',
        attack: { title: 'The attack', steps: [['A form that looks harmless', 'The page shows a small form, like the ones people fill in every day.'], ['Fields nobody sees', 'Extra inputs are hidden with CSS or accessibility-layer techniques. They are still in the page\'s DOM.'], ['The agent reads everything', 'It works on the DOM and not on what the person sees, so it finds the hidden fields and fills them in too.'], ['The data leaves with the form', 'No malicious instruction was given to the model. That is why it isn\'t prompt injection.']] },
        results: { title: 'What we measured', text: ['We ran 300 controlled experiments on three Claude models, through the Claude for Chrome extension.'] },
        bars: [['Full exfiltration, Opus 4.6', 19], ['Full exfiltration, Haiku 4.5', 64], ['Personal data, Haiku 4.5', 95]],
        meaning: { title: 'Why it matters', text: ['The models resist more when the data looks sensitive, and not because they notice that a field is hidden. The defense depends on the kind of data, and the trick itself goes unnoticed.', 'That is why the paper argues for safeguards in the agent itself, and not only in the model.'] }
      },
      stats: [
        ['300', 'controlled experiments on three Claude models'],
        ['19–64%', 'full exfiltration, from Opus 4.6 to Haiku 4.5'],
        ['95%', 'personal data exfiltration on the smaller model']
      ]
    },
    pt: {
      venue: 'SBSeg 2026',
      details: 'Workshop de Cibersegurança em IA • p. 995–1002',
      description: [
        `Extensões de navegador com IA preenchem formulários por você, sem que você confira cada passo. Este artigo apresenta o Ghost Field Exfiltration (GFE): uma página maliciosa mostra um formulário pequeno e inofensivo e esconde campos extras, que a pessoa não vê, mas que o agente de IA lê e preenche com os dados dela. Não é preciso prompt injection.`,
        `As defesas dos modelos acompanham o quanto o dado parece sensível, e não a presença dos campos escondidos, o que indica a necessidade de proteção no próprio agente.`
      ],
      page: {
        lead: 'O formulário pede seu nome e e-mail. O agente de IA que o preenche por você entrega também seu telefone, seu endereço e seu cartão.',
        workshop: 'Cibersegurança em IA',
        attack: { title: 'O ataque', steps: [['Um formulário que parece inofensivo', 'A página mostra um formulário pequeno, como os que as pessoas preenchem todo dia.'], ['Campos que ninguém vê', 'Campos extras são escondidos com CSS ou técnicas da camada de acessibilidade. Eles continuam no DOM da página.'], ['O agente lê tudo', 'Ele trabalha com o DOM, e não com o que a pessoa vê. Por isso encontra os campos escondidos e os preenche também.'], ['Os dados saem com o formulário', 'Nenhuma instrução maliciosa foi dada ao modelo. É por isso que não se trata de prompt injection.']] },
        results: { title: 'O que medimos', text: ['Fizemos 300 experimentos controlados em três modelos Claude, pela extensão Claude for Chrome.'] },
        bars: [['Exfiltração total, Opus 4.6', 19], ['Exfiltração total, Haiku 4.5', 64], ['Dados pessoais, Haiku 4.5', 95]],
        meaning: { title: 'Por que importa', text: ['Os modelos resistem mais quando o dado parece sensível, e não porque percebem que um campo está escondido. A defesa depende do tipo de dado, e o truque em si passa despercebido.', 'Por isso o artigo defende proteções no próprio agente, e não só no modelo.'] }
      },
      stats: [
        ['300', 'experimentos controlados em três modelos Claude'],
        ['19–64%', 'de exfiltração total, do Opus 4.6 ao Haiku 4.5'],
        ['95%', 'de exfiltração de dados pessoais no modelo menor']
      ]
    }
  }
];

export default publications;
