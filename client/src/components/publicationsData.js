import GhostFieldDemo from './GhostFieldDemo';

// Para uma nova pesquisa: adicione um item aqui e a animação de fundo dela em publicationScenes.js.
// `Visual` é o componente mostrado ao lado do texto.
const publications = [
  {
    id: 'ghost-fields',
    title: 'AI, Fill This Form',
    subtitle: 'A Simple and Effective Data Exfiltration Attack on LLM-Based Browser Extensions Without Prompt Injection',
    authors: ['Victor Garcia dos Santos', 'Routo Terada', 'Victor Takashi Hayashi', 'Bryan Kano Ferreira'],
    url: 'https://sol.sbc.org.br/index.php/sbseg_estendido/article/view/44554',
    doi: '10.5753/sbseg_estendido.2026.33823',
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
      stats: [
        ['300', 'experimentos controlados em três modelos Claude'],
        ['19–64%', 'de exfiltração total, do Opus 4.6 ao Haiku 4.5'],
        ['95%', 'de exfiltração de dados pessoais no modelo menor']
      ]
    }
  }
];

export default publications;
