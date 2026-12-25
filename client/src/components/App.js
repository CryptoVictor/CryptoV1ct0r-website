import React, { Component } from 'react';
import { Routes, Route } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaInstagram, FaYoutube, FaGraduationCap, FaMoon, FaSun } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { DarkModeProvider, useDarkMode } from '../contexts/DarkModeContext';
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext';
import Header from './Header';
import Home from './Home';
import Projects from './Projects';
import Publications from './Publications';
import Blog from './Blog';
import About from './About';
import Post from './Post';


const AppContent = () => {
    const { t } = useLanguage();

    return (
        <div className="app-container">
            <Header />
            <div className="appzin">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/projects" element={<Projects/>}/>
                    <Route path="/publications" element={<Publications/>}/>
                    <Route path="/blog" element={<Blog/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/:postId" element={<Post/>}/>
                </Routes>
            </div>
            <footer className="footer">
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, marginBottom: 8 }}>
                <a href="https://www.linkedin.com/in/victor-garcia-dos-santos/" target="_blank" rel="noopener noreferrer" title="LinkedIn"><FaLinkedin className="logo-social" size={16} /></a>
                <a href="https://github.com/CryptoVictor" target="_blank" rel="noopener noreferrer" title="GitHub"><FaGithub className="logo-social" size={16} /></a>
                <a href="https://www.instagram.com/v1ct0rgarcia/" target="_blank" rel="noopener noreferrer" title="Instagram"><FaInstagram className="logo-social" size={16} /></a>
                <a href="https://www.youtube.com/@CryptoVictor07" target="_blank" rel="noopener noreferrer" title="YouTube"><FaYoutube className="logo-social" size={16} /></a>
                <a href="https://x.com/CryptoV1ct0r" target="_blank" rel="noopener noreferrer" title="X / Twitter"><FaXTwitter className="logo-social" size={16} /></a>
                <a href="http://lattes.cnpq.br/3801437387394286" target="_blank" rel="noopener noreferrer" title="Lattes"><FaGraduationCap className="logo-social" size={16} /></a>
              </div>
              © 2026 CryptoVictor. {t.rights}
            </footer>
        </div>
    );
};

class App extends Component {
    render() {
        return (
            <DarkModeProvider>
                <LanguageProvider>
                    <AppContent />
                </LanguageProvider>
            </DarkModeProvider>
        );
    }
}
export default App;