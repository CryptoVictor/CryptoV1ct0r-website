// The case study of each project, shown at /projects/<id>; the list only has the summary.
// Facts come from the repositories and from the project documents.
// Sections take `text` (paragraphs) or `steps` ([title, text]).
const pages = {
  baymax: {
    stack: ['ESP32-S3', 'LCD', 'Block IDE', 'Q?JO!'],
    team: 8,
    en: {
      lead: 'Daily routines, one step at a time, for people with cognitive impairments.',
      sections: [
        { title: 'The problem', text: ['Getting dressed is a sequence of small decisions. For people with cognitive impairments, losing track of one step can stop the whole routine, and someone has to be there to guide it.'] },
        { title: 'How it works', steps: [['The therapist builds the routine', 'A no-code IDE with blocks, made for occupational therapists rather than programmers.'], ['The routine is compiled', 'The blocks become a program in Q?JO!, a language the team created for the device.'], ['The device guides the person', 'It speaks each step, shows it on the LCD, lights an LED cue and waits for a button press.'], ['The logs come back', 'It works offline and syncs with the therapist\'s dashboard when it returns to the charger.']] },
        { title: 'Two sides', text: ['The person only sees a battery-powered device that works without internet. The computer stays with the therapist, for building the routines and following the results.'] }
      ]
    },
    pt: {
      lead: 'Rotinas do dia a dia, um passo de cada vez, para pessoas com deficiência cognitiva.',
      sections: [
        { title: 'O problema', text: ['Vestir-se é uma sequência de pequenas decisões. Para pessoas com deficiência cognitiva, perder um passo pode parar a rotina inteira, e alguém precisa estar por perto para guiar.'] },
        { title: 'Como funciona', steps: [['O terapeuta monta a rotina', 'Uma IDE de blocos, sem código, feita para terapeutas ocupacionais e não para programadores.'], ['A rotina é compilada', 'Os blocos viram um programa em Q?JO!, linguagem que a equipe criou para o dispositivo.'], ['O dispositivo guia a pessoa', 'Ele fala cada passo, mostra no LCD, acende um LED de sinalização e espera o toque em um botão.'], ['Os registros voltam', 'Funciona offline e sincroniza com o painel do terapeuta quando volta ao carregador.']] },
        { title: 'Dois lados', text: ['A pessoa só vê um dispositivo a bateria, que funciona sem internet. O computador fica com o terapeuta, para montar as rotinas e acompanhar os resultados.'] }
      ]
    }
  },
  viewshow: {
    stack: ['Telemetry', 'Query API', 'Dashboard', 'Smart TVs'],
    en: {
      lead: 'Seeing playback failures on old TVs before the viewer complains.',
      sections: [
        { title: 'The problem', text: ['Off-the-shelf monitoring tools assume modern devices and protocols. Much of Globoplay\'s audience watches on Smart TVs made between 2013 and 2026, many with little processing power and no support for current telemetry SDKs.', 'When playback failed on those devices, engineers usually heard about it only from user complaints, with no data to find the cause.'] },
        { title: 'How it works', steps: [['Any screen can report', 'The platform takes in playback events, errors and presence signals from any frontend, legacy devices included.'], ['Everything becomes one format', 'Events from very different devices are normalized, so they can be compared.'], ['Teams see it live', 'Failure and quality-of-experience metrics are available in a query API and a dashboard.']] },
        { title: 'What changes', text: ['Engineering teams can see a problem while it is happening, and on which devices, instead of rebuilding it after the fact.'] }
      ]
    },
    pt: {
      lead: 'Enxergar as falhas de reprodução em TVs antigas antes que o público reclame.',
      sections: [
        { title: 'O problema', text: ['Ferramentas de monitoramento prontas pressupõem dispositivos e protocolos modernos. Grande parte do público do Globoplay assiste em Smart TVs fabricadas entre 2013 e 2026, muitas com pouco processamento e sem suporte aos SDKs de telemetria atuais.', 'Quando a reprodução falhava nesses aparelhos, os engenheiros geralmente só ficavam sabendo pelas reclamações, sem dados para encontrar a causa.'] },
        { title: 'Como funciona', steps: [['Qualquer tela pode reportar', 'A plataforma recebe eventos de reprodução, erros e sinais de presença de qualquer frontend, inclusive de aparelhos antigos.'], ['Tudo vira um formato só', 'Eventos de dispositivos muito diferentes são normalizados para poderem ser comparados.'], ['As equipes veem ao vivo', 'Métricas de falha e de qualidade de experiência ficam em uma API de consulta e em um dashboard.']] },
        { title: 'O que muda', text: ['As equipes de engenharia veem o problema enquanto ele acontece, e em quais aparelhos, em vez de reconstruí-lo depois.'] }
      ]
    }
  },
  pangolim: {
    stack: ['Linear programming', 'Simplex', 'SciPy', 'Clustering'],
    en: {
      lead: 'Credit limits chosen by an optimization model instead of a rule of thumb.',
      sections: [
        { title: 'The problem', text: ['A pre-approved limit that is too low loses revenue, and one that is too high brings defaults. The right number depends on profitability, risk and how much each customer can pay, all at once and for a very large base.'] },
        { title: 'How it works', steps: [['Data comes in', 'The cockpit takes .csv, .xlsx and .parquet datasets and applies the eligibility filters.'], ['The decision becomes math', 'The problem is modeled as a linear program that balances return and default risk.'], ['Our own Simplex solves it', 'The engine was written from scratch with Bland\'s rule, which prevents cycling, and validated against SciPy\'s linprog.'], ['Clusters make it scale', 'Similar customers are grouped, so the model can handle millions of records.']] },
        { title: 'For whoever decides', text: ['Users can configure and simulate scenarios, compare finished runs and follow the KPIs in a dashboard. Results are exported to JSON, CSV and PDF.'] }
      ]
    },
    pt: {
      lead: 'Limites de crédito escolhidos por um modelo de otimização, e não por regra de bolso.',
      sections: [
        { title: 'O problema', text: ['Um limite pré-aprovado baixo demais perde receita, e um alto demais traz inadimplência. O valor certo depende de rentabilidade, risco e capacidade de pagamento de cada cliente, tudo ao mesmo tempo e em uma base enorme.'] },
        { title: 'Como funciona', steps: [['Os dados entram', 'O cockpit recebe bases .csv, .xlsx e .parquet e aplica os filtros de elegibilidade.'], ['A decisão vira matemática', 'O problema é modelado como um programa linear que equilibra retorno e risco de inadimplência.'], ['O nosso Simplex resolve', 'O motor foi escrito do zero com a regra de Bland, que evita ciclos, e validado contra o linprog do SciPy.'], ['Os clusters dão escala', 'Clientes parecidos são agrupados, e o modelo passa a lidar com milhões de registros.']] },
        { title: 'Para quem decide', text: ['É possível configurar e simular cenários, comparar execuções concluídas e acompanhar os KPIs em um dashboard. Os resultados são exportados em JSON, CSV e PDF.'] }
      ]
    }
  },
  nofeeling: {
    stack: ['Java', 'Spring Boot', 'Next.js', 'PostgreSQL'],
    team: 7,
    en: {
      lead: 'Which base, truck and aircraft should go to each wildfire, decided by graph algorithms.',
      sections: [
        { title: 'The problem', text: ['Suzano responded to wildfires with manual, subjective decisions. With several outbreaks at once, that means resources in the wrong place and minutes lost while the fire spreads.'] },
        { title: 'How it works', steps: [['The operation becomes a graph', 'Bases, vehicles and fires are nodes, and the edges carry the cost of sending each resource.'], ['Two algorithms solve it', 'Cost Scaling (push-relabel) and Network Simplex look for the allocation with the lowest cost.'], ['Shortages are part of the model', 'In the Network Simplex, a fictitious base shows how much is missing when demand is greater than supply.']] },
        { title: 'What we compared', text: ['Both were tested in three scenarios: crisis, normal operation and a single fire. Cost Scaling computes real distances from UTM coordinates, while Network Simplex uses less memory and makes shortages easier to audit.'] }
      ]
    },
    pt: {
      lead: 'Qual base, caminhão e aeronave deve ir a cada incêndio, decidido por algoritmos de grafos.',
      sections: [
        { title: 'O problema', text: ['A Suzano respondia aos incêndios florestais com decisões manuais e subjetivas. Com vários focos ao mesmo tempo, isso significa recursos no lugar errado e minutos perdidos enquanto o fogo avança.'] },
        { title: 'Como funciona', steps: [['A operação vira um grafo', 'Bases, veículos e focos são nós, e as arestas carregam o custo de enviar cada recurso.'], ['Dois algoritmos resolvem', 'O Cost Scaling (push-relabel) e o Network Simplex procuram a alocação de menor custo.'], ['A falta faz parte do modelo', 'No Network Simplex, uma base fictícia mostra quanto falta quando a demanda passa da oferta.']] },
        { title: 'O que comparamos', text: ['Os dois foram testados em três cenários: crise, operação normal e foco único. O Cost Scaling calcula distâncias reais a partir de coordenadas UTM, e o Network Simplex usa menos memória e facilita auditar o que faltou.'] }
      ]
    }
  },
  argos: {
    stack: ['ESP32', 'RFID', 'MQTT', 'Node.js'],
    team: 7,
    demo: 'https://www.youtube.com/watch?v=zPGXsDBjmhk',
    en: {
      lead: 'Two-factor access control for the restricted rooms of a railway.',
      sections: [
        { title: 'The problem', text: ['Restricted rooms hold sensitive parts of the railway infrastructure. It is not enough to lock the door: the operation needs to know who tried to enter, when, and whether they got in.'] },
        { title: 'How it works', steps: [['Something you have', 'An RFID card identifies the person, with no contact.'], ['Something you know', 'A password on the matrix keypad confirms it.'], ['An answer on the spot', 'The LCD, an RGB LED and a buzzer tell whether access was granted, denied or misread.'], ['A record of everything', 'Each attempt goes to a dashboard, for auditing and for finding unusual patterns.']] },
        { title: 'From breadboard to case', text: ['The circuit started in a simulator and on a breadboard, and was then soldered and fixed in a physical case. A computer vision module, to check the person visually, was started and remained partial.'] }
      ]
    },
    pt: {
      lead: 'Controle de acesso em dois fatores para as salas restritas de uma ferrovia.',
      sections: [
        { title: 'O problema', text: ['As salas restritas guardam partes sensíveis da infraestrutura ferroviária. Não basta trancar a porta: a operação precisa saber quem tentou entrar, quando, e se conseguiu.'] },
        { title: 'Como funciona', steps: [['Algo que você tem', 'Um cartão RFID identifica a pessoa, sem contato.'], ['Algo que você sabe', 'Uma senha no teclado matricial confirma.'], ['Uma resposta na hora', 'O LCD, um LED RGB e um buzzer avisam se o acesso foi permitido, negado ou lido com erro.'], ['Um registro de tudo', 'Cada tentativa vai para um dashboard, para auditoria e para achar padrões incomuns.']] },
        { title: 'Da protoboard à case', text: ['O circuito começou em um simulador e na protoboard, e depois foi soldado e fixado em uma case física. Um módulo de visão computacional, para conferir a pessoa visualmente, foi iniciado e ficou parcial.'] }
      ]
    }
  },
  finsight: {
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas'],
    team: 7,
    demo: 'https://youtu.be/8iCDw3Zmq18',
    en: {
      lead: 'Knowing which charges are likely to go unpaid before they are due.',
      sections: [
        { title: 'The problem', text: ['Defaults hit the cash flow of the companies that use Finnet\'s billing platform. By the time a charge is overdue, there is little left to do except collect it.'] },
        { title: 'How it works', steps: [['History becomes signal', 'The models learn from past billing transactions.'], ['Each charge gets a forecast', 'It is classified as on time, late or in default.'], ['Risk becomes a score', 'A probability helps decide where to act first.'], ['The month becomes a number', 'The system also estimates how much will be received and the default rate of the period.']] },
        { title: 'The models', text: ['Random Forest, XGBoost and logistic regression, built in Python and designed to be integrated into Luna, Finnet\'s platform.'] }
      ]
    },
    pt: {
      lead: 'Saber quais cobranças têm chance de não ser pagas antes do vencimento.',
      sections: [
        { title: 'O problema', text: ['A inadimplência atinge o caixa das empresas que usam a plataforma de cobranças da Finnet. Quando uma cobrança já venceu, sobra pouco a fazer além de cobrar.'] },
        { title: 'Como funciona', steps: [['O histórico vira sinal', 'Os modelos aprendem com as cobranças passadas.'], ['Cada cobrança ganha uma previsão', 'Ela é classificada como em dia, em atraso ou inadimplente.'], ['O risco vira nota', 'Uma probabilidade ajuda a decidir onde agir primeiro.'], ['O período vira número', 'O sistema também estima quanto será recebido e o percentual de inadimplência.']] },
        { title: 'Os modelos', text: ['Random Forest, XGBoost e regressão logística, feitos em Python e pensados para serem integrados à Luna, a plataforma da Finnet.'] }
      ]
    }
  },
  diana: {
    stack: ['Node.js', 'Express', 'EJS', 'SQL'],
    team: 7,
    en: {
      lead: 'One place for parents to follow their children\'s school life.',
      sections: [
        { title: 'The problem', text: ['Reports, absences, messages, calendars and homework reach parents through different channels. It is easy to miss something, and hard to see how the child is doing as a whole.'] },
        { title: 'What it brings together', steps: [['Academic life', 'Reports, absences and assigned tasks.'], ['Communication', 'The school\'s messages, in the same place.'], ['The family\'s week', 'School events in a calendar, so parents can plan around them.']] },
        { title: 'How it was built', text: ['A web application in the MVC pattern, with the pages rendered on the server. The work went from personas and wireframes to a high-fidelity prototype, and only then to code, with automated tests at the end.'] }
      ]
    },
    pt: {
      lead: 'Um só lugar para os pais acompanharem a vida escolar dos filhos.',
      sections: [
        { title: 'O problema', text: ['Boletins, faltas, comunicados, calendários e tarefas chegam aos pais por canais diferentes. É fácil perder algo, e difícil enxergar como o filho está indo no conjunto.'] },
        { title: 'O que ela reúne', steps: [['A vida acadêmica', 'Boletins, faltas e tarefas.'], ['A comunicação', 'Os comunicados da escola, no mesmo lugar.'], ['A semana da família', 'Os eventos da escola em um calendário, para os pais se organizarem.']] },
        { title: 'Como foi construída', text: ['Uma aplicação web no padrão MVC, com as páginas geradas no servidor. O trabalho foi de personas e wireframes a um protótipo de alta fidelidade, e só então ao código, com testes automatizados no fim.'] }
      ]
    }
  },
  workxp: {
    stack: ['JavaScript', '2D pixel art', 'Serious game'],
    team: 8,
    demo: 'https://inteli-college.github.io/2025-1A-T18-IN01-G02/',
    en: {
      play: true,
      lead: 'A career guide you play, in pixel art.',
      sections: [
        { title: 'The problem', text: ['Managing your own career is a skill, but it is usually taught with documents few people read. Vivo wanted its employees to learn it by doing.'] },
        { title: 'The phases', steps: [['The resume', 'The player puts together a resume and gets a passport for the journey.'], ['Cases, interviews and feedback', 'The selection process, from the inside.'], ['Continuous learning', 'What to do after getting the job.'], ['The Purple Museum', 'The last stop before the final badge.']] },
        { title: 'For everyone', text: ['The game was designed to be accessible to people with color blindness, and has narration for people with low vision, which can be turned on in the settings.'] }
      ]
    },
    pt: {
      play: true,
      lead: 'Um guia de carreira que se joga, em pixel art.',
      sections: [
        { title: 'O problema', text: ['Cuidar da própria carreira é uma habilidade, mas costuma ser ensinada em documentos que pouca gente lê. A Vivo queria que os colaboradores aprendessem fazendo.'] },
        { title: 'As fases', steps: [['O currículo', 'O jogador monta um currículo e ganha um passaporte para a jornada.'], ['Cases, entrevistas e feedback', 'O processo seletivo, visto de dentro.'], ['Aprendizado contínuo', 'O que fazer depois de conseguir a vaga.'], ['O Museu Púrpura', 'A última parada antes do badge final.']] },
        { title: 'Para todo mundo', text: ['O jogo foi pensado para ser acessível a pessoas com daltonismo e tem narração para pessoas com baixa visão, que pode ser ligada nas configurações.'] }
      ]
    }
  }
};

export default pages;
