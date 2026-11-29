import React from 'react';
import { profile } from '../data/profile';
import { portfolioFocus } from '../data/focus';

function Header() {
    return (
        <header id="header" className="portfolio-hero" aria-labelledby="hero-title">
            <div className="hero-inner">
                <img className="hero-portrait" src={profile.portrait} alt="" />
                <div className="hero-copy">
                    <h1 id="hero-title">{profile.name}</h1>
                    <p>{portfolioFocus}</p>
                    <a className="hero-action" href="#portfolio">View selected work <span aria-hidden="true">↓</span></a>
                </div>
            </div>
        </header>
    );
}

export default Header;
