import asteroidPoster from '../assets/asteroid-game-poster.jpg';
import searchEnginePoster from '../assets/search-engine-poster.jpg';
import asteroidVideo from '../assets/Asteroid.mp4';
import searchEngineVideo from '../assets/search.mp4';

export const projectCategories = [
    { id: 'software', label: 'Software' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'ai-ml', label: 'AI / ML' },
    { id: 'experiments', label: 'Experiments' },
];

export const featuredProjectId = 'search-engine';

export const projects = [
    {
        id: 'personal-website',
        title: 'Personal Website',
        categories: ['software'],
        context: 'A single place to explore my projects, résumé, and contact information.',
        role: 'Designed and built the portfolio.',
        stack: ['React', 'Chakra UI', 'JavaScript', 'CSS'],
        outcome: 'Built a responsive site with embedded project demos and direct links to my work.',
        details: 'The layout uses Flexbox and Grid to adapt from phones to desktops.',
        links: [{ href: '#contact', label: 'Share feedback' }],
    },
    {
        id: 'asteroid-game',
        title: 'Asteroid Game',
        categories: ['software', 'experiments'],
        context: 'A browser game where players steer a spacecraft through incoming asteroids.',
        role: 'Built the gameplay, collision detection, and scoring.',
        stack: ['JavaScript', 'jQuery'],
        outcome: 'Implemented difficulty levels with different spawn rates and a scoreboard based on survival time.',
        details: 'Asteroids spawn at random and move at one of three speeds. The player earns 40 points for every half-second they survive.',
        media: { src: asteroidVideo, poster: asteroidPoster, label: 'Asteroid Game gameplay', description: 'Gameplay demo of the spacecraft avoiding asteroids.' },
    },
    {
        id: 'search-engine',
        title: 'Search Engine',
        categories: ['software'],
        context: 'A web application for indexing documents and retrieving them through search.',
        role: 'Built indexing and query logic, the web interface, and the backend API.',
        stack: ['Flask', 'SQL', 'JavaScript', 'HTML', 'CSS'],
        outcome: 'Delivered a searchable index and a REST API for submitting documents and retrieving results.',
        details: 'SQL stores the indexed data. The Flask API exposes indexing and query operations, and the browser interface displays the results.',
        media: { src: searchEngineVideo, poster: searchEnginePoster, label: 'Search Engine demonstration', description: 'Demo of submitting a query and viewing search results.' },
    },
    {
        id: 'hand-gestures',
        title: 'Shortcutted Hand Gestures',
        categories: ['ai-ml', 'experiments'],
        context: 'A computer vision project concept for triggering software shortcuts with hand gestures.',
        details: 'The proposed work includes collecting gesture samples across different environments and testing recognition under varied lighting and backgrounds.',
    },
    {
        id: 'instagram-clone',
        title: 'Instagram Clone',
        categories: ['software'],
        context: 'A full-stack photo-sharing project that explores core social interactions.',
        role: 'Built the React interface, Flask API, and SQLite data layer.',
        stack: ['React', 'Flask', 'SQLite', 'jQuery'],
        outcome: 'Implemented authentication, profiles, posts, comments, and likes.',
        details: 'The interface uses AJAX to update post interactions without a full page reload.',
    },
    {
        id: 'schedule-smart',
        title: 'ScheduleSmart',
        categories: ['mobile', 'ai-ml'],
        context: 'An iOS scheduling app created for the TikTok Hackathon.',
        role: 'Designed and developed the scheduling app.',
        stack: ['SwiftUI', 'EventKit'],
        outcome: 'Integrated Apple Calendar events and built day, week, and month views.',
        details: 'EventKit connects the scheduling interface with Apple Calendar so users can view and manage their events in the app.',
        links: [{ href: 'https://devpost.com/software/schedulesmart', label: 'View ScheduleSmart on Devpost' }],
    },
];
