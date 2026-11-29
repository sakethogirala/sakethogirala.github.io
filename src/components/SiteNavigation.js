import React, { useEffect, useRef, useState } from 'react';
import { useColorMode } from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';

const links = [
    ['header', 'Home'],
    ['about', 'About'],
    ['classes', 'Classes'],
    ['workexp', 'Experience'],
    ['portfolio', 'Projects'],
    ['resume', 'Résumé'],
    ['contact', 'Contact'],
];

// Match the desktop breakpoint in shell.css.
const desktopQuery = '(min-width: 1024px)';

function SiteNavigation() {
    const { colorMode, toggleColorMode } = useColorMode();
    const [expanded, setExpanded] = useState(false);
    const [activeId, setActiveId] = useState('header');
    const barRef = useRef(null);
    const toggleRef = useRef(null);

    useEffect(() => {
        const sections = links.map(([id]) => document.getElementById(id));
        let frame;

        const updateActiveSection = () => {
            const threshold = barRef.current.getBoundingClientRect().bottom + 24;
            let currentSection = sections[0];
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= threshold) currentSection = section;
            }

            const { scrollHeight, clientHeight } = document.documentElement;
            if (scrollHeight > clientHeight && window.scrollY + clientHeight >= scrollHeight - 1) {
                currentSection = sections[sections.length - 1];
            }
            setActiveId(currentSection.id);
        };

        const scheduleUpdate = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(updateActiveSection);
        };

        const followHash = () => {
            const section = sections.find(({ id }) => window.location.hash === '#' + id);
            section?.scrollIntoView();
            scheduleUpdate();
        };

        const resizeObserver = new ResizeObserver(scheduleUpdate);
        sections.forEach(section => resizeObserver.observe(section));
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);
        window.addEventListener('hashchange', followHash);
        followHash();

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            window.removeEventListener('hashchange', followHash);
        };
    }, []);

    useEffect(() => {
        const desktop = window.matchMedia(desktopQuery);
        const closeMenu = () => setExpanded(false);
        desktop.addEventListener('change', closeMenu);
        return () => desktop.removeEventListener('change', closeMenu);
    }, []);

    useEffect(() => {
        if (!expanded) return;

        const dismissOutside = event => {
            if (barRef.current.contains(event.target)) return;
            const focused = document.activeElement;
            if (focused === document.body || barRef.current.contains(focused)) {
                toggleRef.current.focus({ preventScroll: true });
            }
            setExpanded(false);
        };

        document.addEventListener('click', dismissOutside);
        return () => document.removeEventListener('click', dismissOutside);
    }, [expanded]);

    function selectSection(event, id) {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const section = document.getElementById(id);
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        setExpanded(false);
    }

    function handleEscape(event) {
        if (expanded && event.key === 'Escape') {
            event.preventDefault();
            setExpanded(false);
            toggleRef.current.focus();
        }
    }

    return (
        <div
            ref={barRef}
            className="site-bar"
            onKeyDown={handleEscape}
            onBlur={event => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
            }}
        >
            <div className="site-bar-inner">
                <button
                    ref={toggleRef}
                    type="button"
                    className="menu-toggle"
                    aria-controls="portfolio-navigation"
                    aria-expanded={expanded}
                    onClick={() => setExpanded(!expanded)}
                >
                    Menu
                    <span className="menu-chevron" aria-hidden="true" />
                </button>
                <nav id="portfolio-navigation" className="site-nav" aria-label="Portfolio" data-expanded={expanded}>
                    {links.map(([id, label]) => (
                        <a
                            key={id}
                            href={'#' + id}
                            aria-current={activeId === id ? 'location' : undefined}
                            onClick={event => selectSection(event, id)}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="site-utilities">
                    <a className="mobile-contact" href="#contact" onClick={event => selectSection(event, 'contact')}>
                        Contact
                    </a>
                    <button
                        className="theme-toggle"
                        type="button"
                        aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        onClick={toggleColorMode}
                    >
                        {colorMode === 'light' ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SiteNavigation;
