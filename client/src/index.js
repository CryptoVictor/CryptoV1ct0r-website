import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './components/App';
import './index.css';

// React replaces the HTML of the build instead of hydrating it: the theme and the opening
// depend on the visitor, so the two would never match.
const domNode = document.getElementById('root');
domNode.removeAttribute('data-prerendered');

createRoot(domNode).render(
  <Router>
    <App />
  </Router>
);
