import React from 'react';
import { useLanguage, usePosts } from '../../contexts/LanguageContext';
import GoogleAd from '../GoogleAd';

const Post5 = () => {
    const { t } = useLanguage();
    const post = usePosts().find(p => p.id === "post-5");

    if (!post) {
        return <div>{t.postNotFound}</div>;
    }

    return (
        <div className="textoelab">
            <div className="img-blogzin">
                <img src={post.image} alt={post.title} className="blogzin" style={{ objectFit: 'contain' }} />
            </div>
            <h1 className="titulo">{post.title}</h1>
            <h2 className="subtitulo">{post.subtitle}</h2>
            <div className="details">
                {post.date} • {post.author}
            </div>
            {post.content.map((paragraph, index) => (
                <p key={index} className="texto">
                    {paragraph}
                </p>
            ))}
            <GoogleAd />
        </div>
    );
};

export default Post5;
