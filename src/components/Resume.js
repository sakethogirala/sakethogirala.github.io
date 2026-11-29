import { profile } from '../data/profile';
import { focusAreas } from '../data/focus';
import './ProfileActions.css';

function Resume() {
    return (
        <section id="resume" className="container my-5 profile-actions" aria-labelledby="resume-heading">
            <h2 id="resume-heading">Résumé</h2>
            <div className="profile-action-list">
                <a href={profile.resume}>Open résumé (PDF)</a>
                <a href={profile.resume} download>Download résumé (PDF)</a>
            </div>
            <h3>Skills summary</h3>
            <ul className="profile-skills">
                {focusAreas.map(({ id, title, skills }) => (
                    <li key={id}><strong>{title}.</strong> {skills}</li>
                ))}
            </ul>
        </section>
    );
}

export default Resume;
