// Who the site is about. The visible texts and the structured data (seo.js) both read from
// here, so they can't disagree. Only list what a public source or the resume confirms.
import photo from './imgs/victor-garcia-dos-santos.jpg';

const profile = {
  name: 'Victor Garcia dos Santos',
  alternateNames: ['CryptoVictor', 'Victor Garcia'],
  photo,
  jobTitle: { en: 'Quantum Computing Researcher', pt: 'Pesquisador em Computação Quântica' },
  summary: {
    en: 'Computer Science student and quantum computing researcher at Inteli, in São Paulo, Brazil. I work with cryptography, blockchain and the security of AI agents.',
    pt: 'Estudante de Ciência da Computação e pesquisador em computação quântica no Inteli, em São Paulo. Trabalho com criptografia, blockchain e segurança de agentes de IA.'
  },
  knowsAbout: [
    'Cryptography',
    'Quantum Computing',
    'Artificial Intelligence',
    'AI agent security',
    'Blockchain',
    'Ethereum',
    'Account abstraction (ERC-4337)',
    'Distributed Systems',
    'Cybersecurity',
    'Web3'
  ],
  // The first ones are the strongest references
  links: {
    linkedin: 'https://www.linkedin.com/in/victor-garcia-dos-santos/',
    github: 'https://github.com/CryptoVictor',
    lattes: 'http://lattes.cnpq.br/3801437387394286',
    x: 'https://x.com/CryptoV1ct0r',
    youtube: 'https://www.youtube.com/@CryptoVictor07',
    instagram: 'https://www.instagram.com/v1ct0rgarcia/'
  }
};

export default profile;
