import { experience } from '../data/experience';

function WorkExp() {
    return (
        <section id="workexp" className="container text-center my-5">
            <h2 className="mb-4">Work Experience</h2>
            <hr />
            {experience.map(({ id, role, organization, period, logo, details }) => (
                <article key={id} className="mb-5 work-exp-item">
                    <h3><b>{role}</b> | {organization}</h3>
                    <p>{period}</p>
                    <hr />
                    <div className="flex">
                        <img src={logo.src} alt={logo.alt} className="company-logo" />
                        <div className="text-details">
                            <div className="additional-info">
                                <ul>
                                    {details.map(detail => <li key={detail}>{detail}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                </article>
            ))}
        </section>
    );
}

export default WorkExp;
