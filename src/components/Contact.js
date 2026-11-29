import { profile } from '../data/profile';
import './ProfileActions.css';

function Contact() {
    return (
        <section id="contact" className="container my-5 profile-actions" aria-labelledby="contact-heading">
            <h2 id="contact-heading">Contact</h2>
            <ul className="profile-action-list">
                {profile.contacts.map(({ href, label, icon }) => (
                    <li key={label}>
                        <a href={href}>
                            <img src={icon} alt="" width="24" height="24" loading="lazy" />
                            <span>{href.startsWith('mailto:') ? href.slice('mailto:'.length) : label}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Contact;
