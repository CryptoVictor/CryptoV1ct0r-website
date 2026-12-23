import React from 'react';
const personalImg = "https://plum-atomic-lemur-391.mypinata.cloud/ipfs/bafybeiawz2ml5i55rs634cqtmghp7qb32ginxzffzsxx46fmthwpqunay4";
import { useLanguage, usePosts } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { FaDownload } from 'react-icons/fa';
import resumeEn from './docs/Victor_Garcia_Resume.pdf';
import resumePt from './docs/Victor_Garcia_Curriculo.pdf';

const resumes = {
    en: { file: resumeEn, name: 'Victor_Garcia_Resume.pdf' },
    pt: { file: resumePt, name: 'Victor_Garcia_Curriculo.pdf' }
};

const Home = () => {
    const { language, t } = useLanguage();
    const resume = resumes[language];
    const posts = usePosts();

    return (
            <div>
                <div className="member-container">
                    <div className="membro">
                        <img src={personalImg} className="imagem-circular"/>
                        <center>
                            <h3 className="fontezao3cor">CryptoVictor</h3>
                            <h4>{t.tagline}</h4>
                            <a href={resume.file} download={resume.name} title={t.downloadResume} aria-label={t.downloadResume} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 12, color: 'var(--text-secondary)', fontSize: '0.95rem', textDecoration: 'none' }}>
                                <FaDownload size={14} />
                            </a>
                        </center>
                    </div>
                </div>
                <br/>
                <div className="projects-container">
                    {posts.slice(0, 2).map(post => (
                      <Link to={`/${post.id}`} className="post-link" key={post.id}>
                        <div className="project-card">
                          <img src={post.image} className="project-logo" alt={post.title} />
                          <div className="post-content-2">
                            <h3 className="post-title-2">{post.title}</h3>
                            <p className="post-description-2">{post.subtitle}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
            </div>
    );
}

export default Home;