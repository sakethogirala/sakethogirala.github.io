import asteroidVideo from '../assets/Asteroid.mp4';
import searchEngineVideo from '../assets/search.mp4';

export const projects = [
    {
        id: "personal-website",
        title: "Personal Website",
        details: [
            "Created a robust, responsive personal website using React and Chakra UI, which showcases a portfolio of projects, resume, and contact information. The website features dynamic content, including interactive tabs and embedded media such as videos, demonstrating a high level of user engagement.",
            "Integrated modern web development technologies including HTML5, CSS3, and JavaScript, ensuring high performance and cross-browser compatibility. Employed React Hooks for state management and optimized React components for faster rendering and improved user experience.",
            "Utilized CSS Flexbox and Grid systems to create a fluid and adaptable layout that responds smoothly to different screen sizes. This approach ensures that the website offers an optimal viewing experience across all devices, from desktops to smartphones.",
            {
                text: "",
                link: {
                    href: "#contact",
                    label: "Let me know what you think!"
                }
            }
        ]
    },
    {
        id: "asteroid-game",
        title: "Asteroid Game",
        video: asteroidVideo,
        details: [
            "Pioneered the creation of an engaging \"Asteroids\" game, written in JavaScript and jQuery, featuring a compatible UI with cross-browser compatibility, successfully functioning on the latest version of Google Chrome.",
            "Devised game logic for random asteroid generation with varying speeds (1x, 3x, and 5x) and spawn rates (1000 ms for easy to 600 ms for hard level), enhancing difficulty and user engagement across multiple levels.",
            "Programmed a real-time scoreboard that updated every 500 ms, incorporating a scoring system rewarding players' survival skills and strategic maneuvering, with scores increasing by 40 points for every half-second survived.",
            "Incorporating algorithms that accurately determine the intersections between player-controlled spacecraft and randomly generated asteroids, the game provides a dynamically challenging environment that tests and improves player reaction times and strategic planning."
        ]
    },
    {
        id: "search-engine",
        title: "Search Engine",
        video: searchEngineVideo,
        details: [
            "Constructed a robust search engine application utilizing modern web technologies, integrating JavaScript frameworks for dynamic client-side interactions, HTML5 for semantic structuring, and CSS3 for responsive and visually appealing design.",
            "Designed and optimized sophisticated algorithms for indexing and querying extensive datasets, ensuring rapid and accurate search results. Leveraged SQL for managing indexed data, facilitating efficient storage, retrieval, and manipulation of large volumes of data.",
            "Created a RESTful API using Flask to handle search queries, document indexing, and result retrieval. Demonstrated proficiency in API development and documentation, ensuring secure, scalable, and maintainable backend services to support the search functionality.",
            "Utilized advanced data structures and query optimization techniques to enhance the performance and scalability of the search engine. Conducted comprehensive testing to validate the accuracy, reliability, and efficiency of search results, ensuring a seamless user experience even with large datasets."
        ]
    },
    {
        id: "hand-gestures",
        title: "Shortcutted Hand Gestures",
        details: [
            "Project Objective: Develop a computer vision system that recognizes and interprets shortcutted hand gestures, allowing users to interact with devices or software through intuitive gestures. The system aims to enhance user interfaces by providing a more natural and efficient way to navigate and perform common tasks.",
            "Utilize state-of-the-art deep learning models, such as convolutional neural networks (CNNs) or recurrent neural networks (RNNs), combined with image processing techniques. The system will be developed using libraries such as TensorFlow, PyTorch, or OpenCV for real-time gesture recognition.",
            "Compile a comprehensive dataset of hand gestures, custom-captured images and videos in diverse environments. Train the model to recognize a set of predefined gestures that correspond to specific commands or shortcuts.",
            "Implement the gesture recognition system to work in real-time with high accuracy and low latency on various devices, such as computers, smartphones, or AR/VR systems. Extensive testing will be conducted to ensure the system is robust against different backgrounds, lighting conditions, and user variations."
        ]
    },
    {
        id: "instagram-clone",
        title: "Instagram Clone",
        details: [
            "Engineered a full-stack application replicating key features of Instagram, leveraging React for the front-end to create a dynamic and responsive user interface. Utilized AJAX to facilitate seamless communication between the client and server, ensuring real-time updates for user interactions, such as posting, commenting, and liking within the application.",
            "Designed a RESTful API using Flask to handle user authentication, profile management, and post interactions. Implemented a SQLite database to store user information, posts, comments, and likes, ensuring data integrity and efficient retrieval.",
            "Designed and optimized the application’s data flow and state management using React’s component-based architecture. This approach not only enhanced the modularity and maintainability of the codebase but also improved the overall performance and responsiveness of the application, ensuring a fluid user experience.",
            "Integrated jQuery to handle intricate DOM manipulations and AJAX requests, enhancing the application's ability to provide real-time feedback and updates without requiring full page reloads. This integration significantly improved user engagement by delivering a seamless and interactive browsing experience akin to the actual Instagram platform"
        ]
    },
    {
        id: "schedule-smart",
        title: "ScheduleSmart",
        details: [
            "Developed a comprehensive scheduling application designed to streamline and optimize the process of organizing and managing events, tasks, and appointments. The application aims to enhance productivity and efficiency by providing a user-friendly interface for creating, tracking, and modifying schedules.",
            "Leveraged SwiftUI to build a visually appealing and highly responsive user interface, focusing on an intuitive design that allows users to easily navigate between different scheduling options. The use of SwiftUI ensured that the application was both lightweight and performant across various iOS devices. ",
            "Implemented seamless integration with Apple Calendar through EventKit, enabling real-time synchronization of events and appointments. This integration allows users to view and manage their schedules directly within the app, with the flexibility to switch between Day, Week, and Month views, ensuring a comprehensive and user-friendly experience.",
            {
                text: "Designed and developed ScheduleSmart, an AI-driven application created for the TikTok Hackathon. Check it out ",
                link: {
                    href: "https://devpost.com/software/schedulesmart",
                    label: "here!"
                }
            }
        ]
    }
];
