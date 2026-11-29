import React from 'react';
import { profile } from '../data/profile';

function About() {
    return (
        <section id="about" className="container my-5 about-container">
            <h2 className="mb-4 text-center">About Me</h2>
            <hr />
            <div className="content-wrapper">  {/* This div wraps image and text for side-by-side layout */}
                <div className="about-image">
                    <img src={profile.aboutImage} alt="Saketh Ogirala" width="2080" height="2768" loading="lazy" />
                </div>
                <div className="about-text">
                    {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
            </div>
        </section>
    );
}

export default About;
