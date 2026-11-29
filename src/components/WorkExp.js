import { experience } from '../data/experience';
import './Experience.css';

function WorkExp() {
    return (
        <section id="workexp" className="container my-5 career-section" aria-labelledby="experience-heading">
            <h2 id="experience-heading">Work Experience</h2>
            <ol className="career-timeline">
                {experience.map(({ id, role, organization, period, outcome, logo, details }) => (
                    <li className="career-card" key={id}>
                        <div className="career-role">
                            <img src={logo.src} alt="" width="48" height="48" loading="lazy" />
                            <div>
                                <h3>{role}</h3>
                                <p className="career-period">{organization} · {period}</p>
                            </div>
                        </div>
                        <p>{outcome}</p>
                        <details className="career-disclosure">
                            <summary>Role details <span className="visually-hidden">for {organization}, {period}</span></summary>
                            <ul>
                                {details.map(detail => <li key={detail}>{detail}</li>)}
                            </ul>
                        </details>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default WorkExp;
