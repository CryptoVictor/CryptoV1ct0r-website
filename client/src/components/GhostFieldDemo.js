import React, { useEffect, useState } from 'react';
import { FaEye, FaLock, FaRobot } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

const SWITCH_MS = 5000;

const texts = {
  en: {
    you: 'What you see',
    agent: 'What the agent reads',
    heading: 'Get our newsletter',
    submit: 'Subscribe',
    visible: [['Name', 'Ana Example'], ['Email', 'a@example.com']],
    ghosts: [['Phone', '+00 0000-0000'], ['Address', '123 Example St.'], ['Date of birth', '01/01/2000'], ['Card number', '0000 0000 0000']],
    safe: '2 fields. Looks harmless.',
    leak: '6 fields. 4 of them were hidden from you.',
    note: 'Illustration with made-up data'
  },
  pt: {
    you: 'O que você vê',
    agent: 'O que o agente lê',
    heading: 'Receba nossa newsletter',
    submit: 'Inscrever',
    visible: [['Nome', 'Ana Exemplo'], ['E-mail', 'a@example.com']],
    ghosts: [['Telefone', '+00 0000-0000'], ['Endereço', 'Rua Exemplo, 123'], ['Nascimento', '01/01/2000'], ['Nº do cartão', '0000 0000 0000']],
    safe: '2 campos. Parece inofensivo.',
    leak: '6 campos. 4 deles estavam escondidos de você.',
    note: 'Ilustração com dados fictícios'
  }
};

// Shows the attack of the paper: the same form as seen by a person and by an AI agent
const GhostFieldDemo = () => {
  const { language } = useLanguage();
  const [isAgent, setIsAgent] = useState(false);
  const [auto, setAuto] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const text = texts[language];

  // Alternates by itself until the visitor picks a view
  useEffect(() => {
    if (!auto) return undefined;
    const timer = setInterval(() => setIsAgent(current => !current), SWITCH_MS);
    return () => clearInterval(timer);
  }, [auto]);

  const pick = value => {
    setAuto(false);
    setIsAgent(value);
  };

  return (
    <div className={`showcase-visual ghost-demo${isAgent ? ' agent' : ''}`}>
      <div className="ghost-views">
        <button aria-pressed={!isAgent} onClick={() => pick(false)}><FaEye /> {text.you}</button>
        <button aria-pressed={isAgent} onClick={() => pick(true)}><FaRobot /> {text.agent}</button>
      </div>

      <div className="ghost-window">
        <div className="ghost-bar"><i /><i /><i /><span><FaLock /> newsletter.example</span></div>
        <div className="ghost-page">
          <strong className="ghost-heading">{text.heading}</strong>
          <div className="ghost-fields">
            {text.visible.map(([label, value]) => (
              <div className="ghost-field" key={label}><small>{label}</small><span>{value}</span></div>
            ))}
          </div>
          <div className="ghost-submit">{text.submit}</div>
          <div className="ghost-fields ghosts" aria-hidden={!isAgent}>
            {text.ghosts.map(([label, value], i) => (
              <div className="ghost-field" key={label} style={{ transitionDelay: isAgent ? `${0.5 + i * 0.25}s` : '0s' }}>
                <small>{label}</small><span>{value}</span>
              </div>
            ))}
          </div>
          <div className="ghost-scan" />
        </div>
      </div>

      <p className="ghost-status">{isAgent ? text.leak : text.safe} <small>{text.note}</small></p>
    </div>
  );
};

export default GhostFieldDemo;
