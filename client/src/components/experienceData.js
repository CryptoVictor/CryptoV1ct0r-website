// One screen per job, with its colors here and its animation in experienceScenes.js.
// Same facts as the resumes in ./docs; update both together.
// `years` marks the period on the timeline, as fractions of a year; a list when there is more than one.
const experience = [
  {
    id: 'inteli',
    title: 'Inteli',
    logo: require('./imgs/companies/inteli.png'),
    years: [2026.67, 2027],
    dark: { bg: '#150b33', text: '#f6f2ff', muted: '#bcb0dd', accent: '#b48cff' },
    light: { bg: '#ece6fc', text: '#1b1038', muted: '#574a7c', accent: '#5a2fc2' },
    en: { role: 'Quantum Computing Researcher', period: 'Sep 2026 – Present', points: ['Quantum computing research in a project developed in collaboration with IBM and Flex.', 'Working with Qiskit, randomization and financial algorithms.'] },
    pt: { role: 'Pesquisador em Computação Quântica', period: 'Set 2026 – Atual', points: ['Pesquisa em computação quântica em um projeto desenvolvido em colaboração com a IBM e a Flex.', 'Trabalho com Qiskit, randomização e algoritmos financeiros.'] }
  },
  {
    id: 'nexus',
    title: 'Nexus',
    logo: require('./imgs/companies/nexus.jpg'),
    years: [2026.42, 2026.75],
    dark: { bg: '#2a120a', text: '#fff4ee', muted: '#dcb6a4', accent: '#ff8a5c' },
    light: { bg: '#f9e7df', text: '#2c140b', muted: '#71503f', accent: '#a63c12' },
    en: { role: 'Blockchain Engineer', period: 'Jun 2026 – Sep 2026', points: ['Contributed to core blockchain infrastructure in Rust, focused on cryptography, security and telemetry.', 'Worked in the Core team on the reliability and observability of distributed systems.'] },
    pt: { role: 'Engenheiro Blockchain', period: 'Jun 2026 – Set 2026', points: ['Contribuí para a infraestrutura central de blockchain em Rust, com foco em criptografia, segurança e telemetria.', 'Atuei no time Core em confiabilidade e observabilidade de sistemas distribuídos.'] }
  },
  {
    id: 'picnic',
    title: 'Picnic',
    logo: require('./imgs/companies/picnic.jpg'),
    years: [2025.58, 2026.25],
    dark: { bg: '#0a2b20', text: '#effdf6', muted: '#a4cdba', accent: '#58e0a0' },
    light: { bg: '#def3e8', text: '#0b2a1e', muted: '#3d6252', accent: '#006b47' },
    en: { role: 'Software Engineer', period: 'Aug 2025 – Mar 2026', points: ['Developed Web3 applications across backend, frontend and mobile.', 'Worked with account abstraction and smart contract integrations using Ethers.js and Viem.'] },
    pt: { role: 'Engenheiro de Software', period: 'Ago 2025 – Mar 2026', points: ['Desenvolvi aplicações Web3 em backend, frontend e mobile.', 'Trabalhei com account abstraction e integrações de smart contracts usando Ethers.js e Viem.'] }
  },
  {
    id: 'panorama',
    title: 'Panorama Block',
    logo: require('./imgs/companies/panorama.jpg'),
    years: [2025.25, 2025.67],
    dark: { bg: '#081f3f', text: '#f0f7ff', muted: '#a7c0dd', accent: '#5fb4ff' },
    light: { bg: '#dfebfa', text: '#0a2140', muted: '#435b7b', accent: '#0f5aa8' },
    en: { role: 'Web3 Developer', period: 'Apr 2025 – Aug 2025', points: ['Developed DeFi applications that interact directly with EVM smart contracts.', 'Integrated on-chain logic with backend systems using TypeScript.'] },
    pt: { role: 'Desenvolvedor Web3', period: 'Abr 2025 – Ago 2025', points: ['Desenvolvi aplicações DeFi que interagem diretamente com smart contracts EVM.', 'Integrei lógica on-chain com sistemas de backend usando TypeScript.'] }
  },
  {
    id: 'dux',
    title: 'DUX',
    logo: require('./imgs/companies/dux.jpg'),
    years: [2022.75, 2023.83],
    dark: { bg: '#2b2208', text: '#fffaea', muted: '#d6c795', accent: '#f4c542' },
    light: { bg: '#f7efd5', text: '#2a2109', muted: '#6a5b30', accent: '#7d5a00' },
    en: { role: 'Backend Developer', period: 'Oct 2022 – Oct 2023', points: ['Developed backend solutions for applications in the crypto and blockchain ecosystem.', 'Worked with APIs, data processing and system integrations for digital asset platforms.'] },
    pt: { role: 'Desenvolvedor Backend', period: 'Out 2022 – Out 2023', points: ['Desenvolvi soluções de backend para aplicações do ecossistema cripto e blockchain.', 'Trabalhei com APIs, processamento de dados e integrações de sistemas para plataformas de ativos digitais.'] }
  },
  {
    id: 'volunteering',
    years: [[2025.17, 2025.33], [2026.33, 2026.5]],
    dark: { bg: '#1d2a08', text: '#f9ffec', muted: '#c4d4a0', accent: '#b5e04f' },
    light: { bg: '#edf5d8', text: '#1b2607', muted: '#556238', accent: '#4b6b00' },
    entries: [
      {
        organization: 'TokenNation',
        logo: require('./imgs/companies/tokennation.jpg'),
        en: { role: 'Web3 hackathon mentor', period: 'May 2026 – Jun 2026' },
        pt: { role: 'Mentor de hackathon Web3', period: 'Mai 2026 – Jun 2026' }
      },
      {
        organization: 'Mercado Bitcoin',
        logo: require('./imgs/companies/mercado-bitcoin.jpg'),
        en: { role: 'Research on privacy for DREX', period: 'Mar 2025 – Apr 2025' },
        pt: { role: 'Pesquisa em privacidade para o DREX', period: 'Mar 2025 – Abr 2025' }
      }
    ]
  },
  {
    id: 'education',
    years: [2025, 2029],
    dark: { bg: '#33112a', text: '#fff2fa', muted: '#ddb0cb', accent: '#ff94cf' },
    light: { bg: '#f9e3f0', text: '#34102a', muted: '#734c66', accent: '#a01f70' },
    entries: [
      {
        organization: 'Inteli',
        logo: require('./imgs/companies/inteli.png'),
        en: { role: 'BSc in Computer Science, on a scholarship', period: 'Jan 2025 – Dec 2028 (expected)' },
        pt: { role: 'Bacharelado em Ciência da Computação, como bolsista', period: 'Jan 2025 – Dez 2028 (previsão)' }
      },
      {
        organization: 'Colégio Farias Brito',
        logo: require('./imgs/companies/farias-brito.png'),
        en: { role: 'High school, ITA/IME class, on a scholarship' },
        pt: { role: 'Ensino médio, Turma ITA/IME, como bolsista' }
      },
      {
        organization: 'Etec Parque Belém',
        logo: require('./imgs/companies/etec.png'),
        en: { role: 'Public technical school in São Paulo, where I started to code' },
        pt: { role: 'Escola técnica pública em São Paulo, onde comecei a programar' }
      }
    ]
  }
];

export default experience;
