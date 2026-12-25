const valorUrl = 'https://valor.globo.com/empresas/criptomoedas/noticia/2022/10/14/adolescente-brasileiro-de-15-anos-cria-game-de-leitura-e-vence-maratona-hacker-do-ethereum.ghtml';
const aegisUrl = 'https://ethglobal.com/showcase/aegis-93ox5';

const about = {
  id: 'about',
  title: 'Victor Garcia',
  fade: false,
  dark: { bg: '#071c24', text: '#effcfd', muted: '#a3c6cd', accent: '#4fd8e0' },
  light: { bg: '#dcf1f3', text: '#0c2a30', muted: '#3b5c65', accent: '#006873' },
  en: {
    bio: [
      `At 14, in a public school in São Paulo, I started teaching myself to code because I was curious about blockchain and cryptography. At 15, that curiosity became a game that rewards people for reading, and it won me a prize at ETHBogotá.`,
      `The game led to my first job, and studying opened the rest of the way: a scholarship to Colégio Farias Brito, in the ITA class, and then another to Inteli, where I study Computer Science. Since then I have worked with blockchain at Picnic and Nexus, researched privacy for DREX, Brazil's central bank digital currency, as a volunteer at Mercado Bitcoin, and published a paper on the security of AI agents. Today, alongside the projects that are part of my daily life at college, I do quantum computing research with IBM and Flex.`,
      `They look like different fields, but the question behind them is always the same: does this make someone's life better? I want to dedicate my work to what has a real impact on humanity.`
    ],
    awardsTitle: 'Prizes and awards',
    awards: [
      { type: 'trophy', event: 'ETHGlobal Lisbon 2026', name: 'Best Infrastructure & Tooling on 0G', url: aegisUrl },
      { type: 'trophy', event: 'ETHBogotá 2022', name: 'Best Use of Chainlink Technology', url: valorUrl },
      { type: 'medal', event: 'Jacob Palis Jr. Mathematical Olympiad', name: 'Silver medal' },
      { type: 'medal', event: 'National Science Olympiad', name: 'Silver medal and honorable mention' },
      { type: 'medal', event: 'Brazilian Astronomy Olympiad', name: 'Bronze medal' }
    ]
  },
  pt: {
    bio: [
      `Aos 14 anos, em uma escola pública de São Paulo, comecei a aprender a programar sozinho, por curiosidade sobre blockchain e criptografia. Aos 15, essa curiosidade virou um jogo que recompensa quem lê, e com ele fui premiado no ETHBogotá.`,
      `O jogo me levou ao primeiro emprego, e o estudo abriu o resto do caminho: uma bolsa no Colégio Farias Brito, na Turma ITA, e depois outra no Inteli, onde curso Ciência da Computação. De lá para cá, trabalhei com blockchain na Picnic e na Nexus, pesquisei privacidade para o DREX, a moeda digital do Banco Central, como voluntário no Mercado Bitcoin, e publiquei um artigo sobre segurança de agentes de IA. Hoje, além dos projetos que fazem parte do meu dia a dia na faculdade, faço uma pesquisa em computação quântica ao lado da IBM e da Flex.`,
      `Parecem áreas diferentes, mas a pergunta por trás é sempre a mesma: isso melhora a vida de alguém? Quero dedicar meu trabalho ao que tem impacto real na humanidade.`
    ],
    awardsTitle: 'Prêmios',
    awards: [
      { type: 'trophy', event: 'ETHGlobal Lisbon 2026', name: 'Best Infrastructure & Tooling on 0G', url: aegisUrl },
      { type: 'trophy', event: 'ETHBogotá 2022', name: 'Best Use of Chainlink Technology', url: valorUrl },
      { type: 'medal', event: 'Olimpíada de Matemática Jacob Palis Jr.', name: 'Medalha de prata' },
      { type: 'medal', event: 'Olimpíada Nacional de Ciências', name: 'Medalha de prata e menção honrosa' },
      { type: 'medal', event: 'Olimpíada Brasileira de Astronomia', name: 'Medalha de bronze' }
    ]
  }
};

export default about;
