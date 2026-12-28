import React, { Component } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaInstagram, FaYoutube, FaGraduationCap, FaXTwitter } from './icons';
import { DarkModeProvider } from '../contexts/DarkModeContext';
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext';
import { postPath } from '../routes';
import Head from './Head';
import Header from './Header';
import Home from './Home';
import Projects from './Projects';
import Publications from './Publications';
import Blog from './Blog';
import About from './About';
import Experience from './Experience';
import Project from './Project';
import Publication from './Publication';
import Post from './Post';
import NotFound from './NotFound';
import profile from './profile';
import posts from './postsData';


const pages = {
    '': <Home/>,
    projects: <Projects/>,
    'projects/:projectId': <Project/>,
    publications: <Publications/>,
    'publications/:slug': <Publication/>,
    blog: <Blog/>,
    'blog/:slug': <Post/>,
    about: <About/>,
    experience: <Experience/>
};

const socials = [
    ['linkedin', 'LinkedIn', FaLinkedin],
    ['github', 'GitHub', FaGithub],
    ['instagram', 'Instagram', FaInstagram],
    ['youtube', 'YouTube', FaYoutube],
    ['x', 'X / Twitter', FaXTwitter],
    ['lattes', 'Lattes', FaGraduationCap]
];

const AppContent = () => {
    const { t } = useLanguage();

    return (
        <div className="app-container">
            <Head />
            <Header />
            <div className="appzin">
                <Routes>
                    {['/', '/pt/'].flatMap(root => Object.keys(pages).map(path => (
                        <Route key={root + path} path={root + path} element={pages[path]}/>
                    )))}
                    {/* The first posts lived at /post-N; the server redirects too (vercel.json) */}
                    {posts.map(post => <Route key={post.id} path={`/${post.id}`} element={<Navigate to={postPath(post)} replace/>}/>)}
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </div>
            <footer className="footer">
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, marginBottom: 8 }}>
                {socials.map(([id, name, Icon]) => (
                  <a key={id} href={profile.links[id]} target="_blank" rel="me noopener noreferrer" title={name} aria-label={`${profile.name}, ${name}`}><Icon className="logo-social" size={16} /></a>
                ))}
              </div>
              © 2026 {profile.name} (CryptoVictor). {t.rights}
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