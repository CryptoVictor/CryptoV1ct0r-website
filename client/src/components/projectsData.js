// Cada projeto muda as cores do site inteiro enquanto está na tela.
// `repo` é o link do código, e o botão só aparece quando ele existe.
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
        `A programmable assistive device that guides people with cognitive impairments step by step through daily routines, like getting dressed. Built by a team of 8 at Inteli, in partnership with FMUSP's Occupational Therapy program.`,
        `Therapists build routines in a no-code block IDE. The routine is compiled from our own language (Q?JO!) and sent to a battery-powered ESP32-S3 device, which speaks each step, shows it on an LCD, lights an LED cue and waits for a button press. It works offline and syncs its logs to the therapist's dashboard when it's back on the charger.`
      ]
    },
    pt: {
      period: 'Out 2026 – Dez 2026',
      description: [
        `Um dispositivo assistivo programável que guia pessoas com deficiência cognitiva, passo a passo, em rotinas do dia a dia, como se vestir. Construído por uma equipe de 8 pessoas no Inteli, em parceria com o curso de Terapia Ocupacional da FMUSP.`,
        `Terapeutas montam as rotinas em uma IDE de blocos, sem código. A rotina é compilada a partir da nossa própria linguagem (Q?JO!) e enviada a um dispositivo ESP32-S3 a bateria, que fala cada passo, mostra-o em um LCD, acende um LED de sinalização e espera o toque em um botão. Ele funciona offline e sincroniza os registros com o painel do terapeuta quando volta ao carregador.`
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
        `View Show is a telemetry and observability platform built for Globoplay, Grupo Globo's streaming service, as an academic project at Inteli.`,
        `Off-the-shelf monitoring tools assume modern devices and protocols. Much of Globoplay's audience watches on Smart TVs made between 2013 and 2026, many with little processing power and no support for current telemetry SDKs. When playback failed on those devices, engineers usually heard about it only from user complaints, with no data to find the cause.`,
        `View Show takes in playback events, errors and presence signals from any frontend, legacy devices included. It puts them all into one format and shows quality-of-experience and failure metrics through a query API and a dashboard. Engineering teams can then see problems while they are happening, not after the fact.`
      ]
    },
    pt: {
      period: 'Ago 2026 – Out 2026',
      description: [
        `O View Show é uma plataforma de telemetria e observabilidade construída para o Globoplay, o serviço de streaming do Grupo Globo, como projeto acadêmico no Inteli.`,
        `Ferramentas de monitoramento prontas pressupõem dispositivos e protocolos modernos. Grande parte do público do Globoplay assiste em Smart TVs fabricadas entre 2013 e 2026, muitas com pouco poder de processamento e sem suporte aos SDKs de telemetria atuais. Quando a reprodução falhava nesses aparelhos, os engenheiros geralmente só ficavam sabendo pelas reclamações dos usuários, sem dados para encontrar a causa.`,
        `O View Show recebe eventos de reprodução, erros e sinais de presença de qualquer frontend, inclusive de dispositivos antigos. Ele coloca tudo em um único formato e mostra métricas de falha e de qualidade de experiência por meio de uma API de consulta e um dashboard. Assim, as equipes de engenharia veem os problemas enquanto acontecem, e não depois.`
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
        `An academic project developed at Inteli (Institute of Technology and Leadership) in partnership with Banco PAN.`,
        `The project tackles the challenge of setting pre-approved credit card limits more precisely, balancing profitability, default risk, and each customer's payment capacity. The solution is an optimization cockpit that ingests customer datasets, applies eligibility filters, models the problem as a linear program, and recommends optimal credit limits.`,
        `At its core is a custom-built Simplex engine (with Bland's rule), validated against SciPy's linprog solver for correctness and performance. The platform lets users upload datasets (.csv, .xlsx, .parquet), configure and simulate scenarios, compare completed runs, and visualize KPIs through an interactive dashboard, with results exportable to JSON, CSV, and PDF. Customer clustering enables the model to scale to datasets with millions of records.`
      ]
    },
    pt: {
      period: 'Abr 2026 – Jun 2026',
      description: [
        `Projeto acadêmico desenvolvido no Inteli (Instituto de Tecnologia e Liderança) em parceria com o Banco PAN.`,
        `O projeto enfrenta o desafio de definir com mais precisão os limites pré-aprovados de cartão de crédito, equilibrando rentabilidade, risco de inadimplência e a capacidade de pagamento de cada cliente. A solução é um cockpit de otimização que recebe bases de clientes, aplica filtros de elegibilidade, modela o problema como um programa linear e recomenda os limites de crédito ideais.`,
        `No centro está um motor Simplex próprio (com a regra de Bland), validado contra o linprog do SciPy em correção e desempenho. A plataforma permite enviar bases (.csv, .xlsx, .parquet), configurar e simular cenários, comparar execuções concluídas e visualizar KPIs em um dashboard interativo, com resultados exportáveis em JSON, CSV e PDF. A clusterização de clientes permite que o modelo escale para bases com milhões de registros.`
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
        `Suzano faces the challenge of responding to wildfire outbreaks through manual, subjective processes — leading to suboptimal resource allocation and critical response delays.`,
        `This project develops a graph algorithm-based solution to optimize the selection of operational bases, trucks, and aircraft deployed to each incident. The system simultaneously considers distance, resource availability, fire type and intensity, terrain accessibility, and weather conditions.`,
        `The goal: reduce response time, increase operational efficiency, minimize burned area, and improve field team safety.`
      ]
    },
    pt: {
      period: 'Fev 2026 – Abr 2026',
      description: [
        `A Suzano enfrenta o desafio de responder a focos de incêndio florestal com processos manuais e subjetivos — o que leva a uma alocação de recursos abaixo do ideal e a atrasos críticos na resposta.`,
        `Este projeto desenvolve uma solução baseada em algoritmos de grafos para otimizar a escolha das bases operacionais, dos caminhões e das aeronaves enviados a cada ocorrência. O sistema considera ao mesmo tempo a distância, a disponibilidade de recursos, o tipo e a intensidade do fogo, a acessibilidade do terreno e as condições climáticas.`,
        `O objetivo: reduzir o tempo de resposta, aumentar a eficiência operacional, minimizar a área queimada e melhorar a segurança das equipes em campo.`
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
        `Argos is an IoT-based security and monitoring project developed in partnership with TIC Trens, designed to support the evolution of safety systems used in real railway operations. It is named after the many-eyed giant of Greek mythology, the watchman who sees everything.`,
        `The project focuses on creating a technological foundation for monitoring, access control, and operational safety in restricted railway environments.`
      ]
    },
    pt: {
      period: 'Out 2025 – Dez 2025',
      description: [
        `O Argos é um projeto de segurança e monitoramento baseado em IoT, desenvolvido em parceria com a TIC Trens e pensado para apoiar a evolução dos sistemas de segurança usados em operações ferroviárias reais. O nome vem do gigante de muitos olhos da mitologia grega, o vigia que tudo vê.`,
        `O projeto se concentra em criar uma base tecnológica para monitoramento, controle de acesso e segurança operacional em ambientes ferroviários restritos.`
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
        `FinSight is a project developed in partnership with Finnet, a leading company in B2B financial connectivity solutions in Brazil, which annually processes more than R$ 2.1 trillion in transactions and connects over 3.2 million CNPJs.`,
        `The project was carried out within the scope of Module 3 of the Information Systems course at Inteli – Institute of Technology and Leadership, focused on "Logic for Prediction with Artificial Intelligence."`
      ]
    },
    pt: {
      period: 'Ago 2025 – Out 2025',
      description: [
        `O FinSight é um projeto desenvolvido em parceria com a Finnet, empresa líder em soluções de conectividade financeira B2B no Brasil, que processa mais de R$ 2,1 trilhões em transações por ano e conecta mais de 3,2 milhões de CNPJs.`,
        `O projeto foi realizado no Módulo 3 do curso de Sistemas de Informação do Inteli – Instituto de Tecnologia e Liderança, com foco em "Lógica para Predição com Inteligência Artificial".`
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
        `Diana is a manageable Parent Portal, with the academic information so that parents can access their children's reports, absences, communications, calendars and assigned tasks in a centralised way.`,
        `The parents will be able to keep track of their children's academic life and support them in their studies, as they will have a broader and more organised view of the information.`
      ]
    },
    pt: {
      period: 'Abr 2025 – Jun 2025',
      description: [
        `A Diana é um Portal dos Pais gerenciável, que reúne as informações acadêmicas para que os pais acessem boletins, faltas, comunicados, calendários e tarefas dos filhos de forma centralizada.`,
        `Os pais podem acompanhar a vida acadêmica dos filhos e apoiá-los nos estudos, com uma visão mais ampla e organizada das informações.`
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
        `Work XP is an interactive serious game with learning for the corporate world, which aims to help Vivo employees manage their careers and is accessible to people with color blindness. The style is 2D with pixelated graphics.`
      ]
    },
    pt: {
      period: 'Fev 2025 – Abr 2025',
      description: [
        `O Work XP é um jogo sério e interativo, com aprendizado voltado ao mundo corporativo, que busca ajudar os colaboradores da Vivo a gerir suas carreiras e é acessível a pessoas com daltonismo. O estilo é 2D, com gráficos pixelados.`
      ]
    }
  }
];

export default projects;
