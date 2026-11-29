import { coursework, focusAreas } from '../data/focus';
import './Experience.css';

function Classes() {
    return (
        <section id="classes" className="container my-5 career-section" aria-labelledby="focus-heading">
            <h2 id="focus-heading">Focus Areas</h2>
            <div className="focus-grid">
                {focusAreas.map(({ id, title, description }) => (
                    <div className="career-card" key={id}>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </div>
                ))}
            </div>
            <details className="career-disclosure">
                <summary>University of Michigan coursework</summary>
                <ul className="focus-coursework">
                    {coursework.map(({ shortname, name, url }) => (
                        <li key={shortname}><a href={url}>{shortname} — {name}</a></li>
                    ))}
                </ul>
            </details>
        </section>
    );
}

export default Classes;
