import { useState } from 'react';
import { profile } from '../data/profile';
import { portfolioFocus } from '../data/focus';

function Header() {
    const [nightSky, setNightSky] = useState(false);

    return (
        <header id="header" className="portfolio-hero" aria-labelledby="hero-title">
            <div className="hero-inner">
                <div className="hero-art" data-night-sky={nightSky}>
                    <img className="hero-portrait" src={profile.portrait} alt="" width="919" height="956" />
                </div>
                <div className="hero-copy">
                    <h1 id="hero-title">{profile.name}</h1>
                    <p>{portfolioFocus}</p>
                    <div className="hero-actions">
                        <a className="hero-action" href="#portfolio">View selected work <span aria-hidden="true">↓</span></a>
                        <button className="sky-toggle" type="button" aria-pressed={nightSky} onClick={() => setNightSky(!nightSky)}>
                            Night sky
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
