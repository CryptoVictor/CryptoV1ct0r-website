// Cada projeto muda as cores do site inteiro enquanto está na tela.
// `repo` é o link do código, e o botão só aparece quando ele existe.
// O texto aqui é só o resumo; o estudo de caso de cada projeto fica em projectPages.js.
// `plate` é o fundo da imagem; `fit: 'cover'` faz a imagem ocupar o quadro todo.
const projects = [
  {
    id: 'baymax',
    title: 'Baymax',
    partner: 'FMUSP',
    image: require('./imgs/projects/baymax.jpeg'),
    plate: '#f6f5f0',
    fit: 'full',
    dark: { bg: '#3a0d0f', text: '#fff5f2', muted: '#e3b5b1', accent: '#ff7a70' },
    light: { bg: '#f8e4e1', text: '#2a0f0f', muted: '#74504d', accent: '#b71c1c' },
    en: {
      period: 'Oct 2026 – Dec 2026',
      description: [
        `A programmable assistive device that guides people with cognitive impairments step by step through daily routines, like getting dressed. Built by a team of 8 at Inteli, in partnership with the Occupational Therapy team at FMUSP.`
      ]
    },
    pt: {
      period: 'Out 2026 – Dez 2026',
      description: [
        `Um dispositivo assistivo programável que guia pessoas com deficiência cognitiva, passo a passo, em rotinas do dia a dia, como se vestir. Construído por uma equipe de 8 pessoas no Inteli, em parceria com a equipe de Terapia Ocupacional da FMUSP.`
      ]
    }
  },
  {
    id: 'viewshow',
    title: 'View Show',
    partner: 'Globo',
    image: require('./imgs/projects/viewshow.jpeg'),
    plate: '#0a2a9c',
    fit: 'cover',
    dark: { bg: '#06144f', text: '#ffffff', muted: '#b5c1f2', accent: '#ff8a4c' },
    light: { bg: '#dde5ff', text: '#0a1650', muted: '#45528f', accent: '#c4201f' },
    en: {
      period: 'Aug 2026 – Oct 2026',
      description: [
        `A telemetry and observability platform for Globoplay, Grupo Globo's streaming service. It collects playback events and errors from any device, including Smart TVs from 2013, and shows engineering teams the problems while they are happening.`
      ]
    },
    pt: {
      period: 'Ago 2026 – Out 2026',
      description: [
        `Uma plataforma de telemetria e observabilidade para o Globoplay, o streaming do Grupo Globo. Ela recebe eventos e erros de reprodução de qualquer aparelho, inclusive Smart TVs de 2013, e mostra os problemas às equipes de engenharia enquanto acontecem.`
      ]
    }
  },
  {
    id: 'pangolim',
    title: 'Pangolim',
    partner: 'Banco PAN',
    image: require('./imgs/projects/pangolim.jpeg'),
    plate: '#ffffff',
    dark: { bg: '#2a1d14', text: '#fff6ea', muted: '#d2bda9', accent: '#e8a935' },
    light: { bg: '#faecd8', text: '#2a2420', muted: '#6b5a4c', accent: '#9a4a22' },
    en: {
      period: 'Apr 2026 – Jun 2026',
      description: [
        `An optimization cockpit that recommends pre-approved credit card limits, balancing profitability, default risk and what each customer can pay. At its core is a Simplex engine we wrote from scratch.`
      ]
    },
    pt: {
      period: 'Abr 2026 – Jun 2026',
      description: [
        `Um cockpit de otimização que recomenda limites pré-aprovados de cartão de crédito, equilibrando rentabilidade, risco de inadimplência e o que cada cliente pode pagar. No centro está um motor Simplex que escrevemos do zero.`
      ]
    }
  },
  {
    id: 'nofeeling',
    title: 'NoFeeling',
    partner: 'Suzano',
    repo: 'https://gitlab.com/intelilabs/2026-1a/t15/g06',
    image: require('./imgs/projects/nofeeling.jpeg'),
    plate: '#ffffff',
    dark: { bg: '#06281a', text: '#effff5', muted: '#a5cdb6', accent: '#35d687' },
    light: { bg: '#dcf2e4', text: '#0d2b1c', muted: '#3f6350', accent: '#0a6b34' },
    en: {
      period: 'Feb 2026 – Apr 2026',
      description: [
        `A system that chooses which bases, trucks and aircraft to send to each wildfire. Graph algorithms weigh distance, availability, fire intensity, terrain and weather to shorten the response time.`
      ]
    },
    pt: {
      period: 'Fev 2026 – Abr 2026',
      description: [
        `Um sistema que escolhe quais bases, caminhões e aeronaves enviar a cada incêndio florestal. Algoritmos de grafos pesam distância, disponibilidade, intensidade do fogo, terreno e clima para encurtar o tempo de resposta.`
      ]
    }
  },
  {
    id: 'argos',
    title: 'Argos',
    partner: 'TIC Trens',
    repo: 'https://github.com/InteliProjects/2025-2B-T18-IN04-G02',
    image: require('./imgs/projects/argos.jpeg'),
    plate: '#ffffff',
    dark: { bg: '#14181c', text: '#f4f7fa', muted: '#a9b4bf', accent: '#ffc93c' },
    light: { bg: '#e4e8ec', text: '#14181b', muted: '#505b65', accent: '#7a5200' },
    en: {
      period: 'Oct 2025 – Dec 2025',
      description: [
        `Access control and monitoring for restricted railway rooms, with RFID cards, a password and a live record of every attempt. It is named after the many-eyed giant of Greek mythology, the watchman who sees everything.`
      ]
    },
    pt: {
      period: 'Out 2025 – Dez 2025',
      description: [
        `Controle de acesso e monitoramento para salas ferroviárias restritas, com cartão RFID, senha e registro ao vivo de cada tentativa. O nome vem do gigante de muitos olhos da mitologia grega, o vigia que tudo vê.`
      ]
    }
  },
  {
    id: 'finsight',
    title: 'FinSight',
    partner: 'Finnet',
    repo: 'https://github.com/InteliProjects/2025-2A-T18-IN03-G05',
    image: require('./imgs/projects/finsight.jpeg'),
    plate: '#ffffff',
    dark: { bg: '#0a2a42', text: '#eef7ff', muted: '#a8c5da', accent: '#5cc2f5' },
    light: { bg: '#d9eaf6', text: '#0f2d44', muted: '#3f5d73', accent: '#175780' },
    en: {
      period: 'Aug 2025 – Oct 2025',
      description: [
        `Machine learning models that predict late payments and defaults on the billing platform of Finnet, a B2B financial connectivity company that processes more than R$ 2.1 trillion a year.`
      ]
    },
    pt: {
      period: 'Ago 2025 – Out 2025',
      description: [
        `Modelos de aprendizado de máquina que preveem atrasos e inadimplência na plataforma de cobranças da Finnet, empresa de conectividade financeira B2B que processa mais de R$ 2,1 trilhões por ano.`
      ]
    }
  },
  {
    id: 'diana',
    title: 'Diana',
    partner: "St. Paul's School",
    repo: 'https://github.com/InteliProjects/2025-1B-T18-IN02-G02',
    image: require('./imgs/projects/diana.png'),
    plate: '#8a1f48',
    dark: { bg: '#420f24', text: '#fff3f5', muted: '#e2b3c1', accent: '#f5c65b' },
    light: { bg: '#fadfe7', text: '#3c0f20', muted: '#75465a', accent: '#971a45' },
    en: {
      period: 'Apr 2025 – Jun 2025',
      description: [
        `A parent portal that brings reports, absences, messages, calendars and homework together, so families can follow their children's school life in one place.`
      ]
    },
    pt: {
      period: 'Abr 2025 – Jun 2025',
      description: [
        `Um portal dos pais que reúne boletins, faltas, comunicados, calendários e tarefas, para as famílias acompanharem a vida escolar dos filhos em um só lugar.`
      ]
    }
  },
  {
    id: 'workxp',
    title: 'Work XP',
    partner: 'Vivo',
    repo: 'https://github.com/InteliProjects/2025-1A-T18-IN01-G02',
    image: require('./imgs/projects/workxp.png'),
    plate: '#b44fd6',
    dark: { bg: '#2b0040', text: '#fbf0ff', muted: '#d3addf', accent: '#ff9bf2' },
    light: { bg: '#f1dcf9', text: '#3a0050', muted: '#6a4379', accent: '#7c1599' },
    en: {
      period: 'Feb 2025 – Apr 2025',
      description: [
        `A 2D pixel art game that helps Vivo employees manage their careers, from the resume to continuous learning. Accessible to people with color blindness.`
      ]
    },
    pt: {
      period: 'Fev 2025 – Abr 2025',
      description: [
        `Um jogo 2D em pixel art que ajuda os colaboradores da Vivo a cuidar da carreira, do currículo ao aprendizado contínuo. Acessível a pessoas com daltonismo.`
      ]
    }
  }
];

export default projects;
