import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { featuredProjectId, projectCategories, projects } from '../data/projects';
import './Projects.css';

const portfolioHash = '#portfolio';
const projectHash = id => `${portfolioHash}/${id}`;
const allProjects = { id: 'all', label: 'All projects' };
const filters = [allProjects, ...projectCategories];

function readProjectLocation() {
    return {
        project: projects.find(({ id }) => projectHash(id) === window.location.hash),
        entry: window.history.state?.portfolioProject,
    };
}

function Projects() {
    const [filter, setFilter] = useState(allProjects.id);
    const [location, setLocation] = useState(readProjectLocation);
    const headingRef = useRef(null);
    const dialogRef = useRef(null);
    const previousEntry = useRef(null);
    const dismissedDeepLink = useRef(false);

    const { project, entry } = location;

    useEffect(() => {
        const syncLocation = () => setLocation(readProjectLocation());
        window.addEventListener('hashchange', syncLocation);
        return () => window.removeEventListener('hashchange', syncLocation);
    }, []);

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (project) {
            previousEntry.current = entry;
            if (!dialog.open) dialog.showModal();
            return;
        }

        if (!dialog.open) return;
        dialog.close();

        const origin = previousEntry.current;
        previousEntry.current = null;
        if (dismissedDeepLink.current) {
            dismissedDeepLink.current = false;
            headingRef.current.closest('section').scrollIntoView({ behavior: 'instant' });
            headingRef.current.focus({ preventScroll: true });
        } else if (origin?.hash === window.location.hash) {
            // Restore after the browser and the site navigation finish processing the hash.
            const frame = requestAnimationFrame(() => {
                if (readProjectLocation().project || window.location.hash !== origin.hash) return;
                window.scrollTo({ left: origin.x, top: origin.y, behavior: 'instant' });
                document.getElementById(origin.trigger)?.focus({ preventScroll: true });
            });
            return () => cancelAnimationFrame(frame);
        }
    }, [project, entry]);

    function openProject(event, id) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        window.history.pushState({
            ...window.history.state,
            portfolioProject: {
                documentTime: performance.timeOrigin,
                hash: window.location.hash,
                x: window.scrollX,
                y: window.scrollY,
                trigger: event.currentTarget.id,
            },
        }, '', projectHash(id));
        setLocation(readProjectLocation());
    }

    function closeProject() {
        if (entry?.documentTime === performance.timeOrigin) {
            window.history.back();
        } else {
            dismissedDeepLink.current = true;
            window.history.replaceState(null, '', portfolioHash);
            setLocation(readProjectLocation());
        }
    }

    const visibleProjects = filter === allProjects.id
        ? projects
        : projects.filter(({ categories }) => categories.includes(filter));
    const featured = filter === allProjects.id
        ? visibleProjects.find(({ id }) => id === featuredProjectId)
        : undefined;

    return (
        <section id="portfolio" className="container my-5" aria-labelledby="projects-heading">
            <h2 id="projects-heading" ref={headingRef} tabIndex={-1}>Projects</h2>
            <div className="project-filters" role="group" aria-label="Filter projects">
                {filters.map(({ id, label }) => (
                    <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                        {label}
                    </button>
                ))}
            </div>
            <p className="visually-hidden" role="status">
                {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
            </p>
            {featured && <ProjectCard project={featured} featured onOpen={openProject} />}
            <div className="project-grid">
                {visibleProjects.filter(item => item !== featured).map(item => (
                    <ProjectCard key={item.id} project={item} onOpen={openProject} />
                ))}
            </div>
            <dialog
                ref={dialogRef}
                className="project-dialog"
                aria-labelledby="project-dialog-title"
                onCancel={event => {
                    event.preventDefault();
                    closeProject();
                }}
            >
                {project && (
                    <>
                        <div className="project-dialog-header">
                            <h3 id="project-dialog-title">{project.title}</h3>
                            <button type="button" onClick={closeProject}>Close project</button>
                        </div>
                        <p>{project.context}</p>
                        <ProjectFacts project={project} />
                        <p>{project.details}</p>
                        {project.media && <ProjectMedia media={project.media} />}
                        <ProjectLinks links={project.links} />
                    </>
                )}
            </dialog>
        </section>
    );
}

function ProjectCard({ project, featured, onOpen }) {
    const { id, title, context, media, links } = project;
    return (
        <article className={featured ? 'project-card project-featured' : 'project-card'}>
            <div className="project-card-copy">
                {featured && <p className="project-featured-label">Featured project</p>}
                <h3>{title}</h3>
                <p>{context}</p>
                <ProjectFacts project={project} />
                <div className="project-actions">
                    <a id={`view-${id}`} href={projectHash(id)} onClick={event => onOpen(event, id)} aria-haspopup="dialog">
                        View {title}
                    </a>
                    <ProjectLinks links={links} />
                </div>
            </div>
            {media && <ProjectMedia media={media} />}
        </article>
    );
}

function ProjectFacts({ project: { role, stack, outcome } }) {
    if (!role && !stack && !outcome) return null;

    return (
        <dl className="project-facts">
            {role && <div><dt>Role</dt><dd>{role}</dd></div>}
            {stack && <div><dt>Stack</dt><dd>{stack.join(', ')}</dd></div>}
            {outcome && <div><dt>Outcome</dt><dd>{outcome}</dd></div>}
        </dl>
    );
}

function ProjectMedia({ media }) {
    return (
        <figure className="project-media">
            <video controls playsInline preload="none" poster={media.poster} aria-label={media.label} src={media.src} />
            <figcaption>{media.description}</figcaption>
        </figure>
    );
}

function ProjectLinks({ links }) {
    return links?.map(({ href, label }) => <a key={href} href={href}>{label}</a>);
}

export default Projects;
