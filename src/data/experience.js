import Bosch from '../assets/bosch.jpeg';
import Stem from '../assets/stem1.jpeg';
import Neuroprop from '../assets/Neuroprop.jpg';

export const experience = [
    {
        id: "neuroprop-2024",
        role: "AI/ML Software Engineer Intern",
        organization: "Neuroprop",
        period: "Began June 2024",
        outcome: "Built a system that analyzes real estate investment opportunities for lenders.",
        logo: {
            src: Neuroprop,
            alt: "NeuroProp"
        },
        details: [
            "Developed a robust AI-driven system leveraging reinforced and unsupervised learning algorithms to analyze and predict the most promising real estate investment opportunities for lenders, optimizing decision-making based on their previous investment patterns and market trends.",
            "Engineered a scalable PostgreSQL database schema to efficiently manage and store a comprehensive set of real estate property data, including critical attributes such as geographical location, historical pricing data, market trends, and dynamically generated investment potential scores.",
            "Led the design and development of a responsive front-end interface using Django templating with HTML, Bootstrap for styling, and advanced JavaScript libraries such as jQuery, Dropzone.js, and ApexCharts. The interface was tailored to deliver an intuitive user experience, allowing lenders to easily navigate and visualize complex real estate data, compare investment options, and make informed decisions based on detailed analytical insights.",
            "Collaborated closely with cross-functional teams, including data scientists and UI/UX designers, to align the AI models with user needs, ensuring that the final application not only delivered high-accuracy predictions but also provided an engaging and user-friendly experience."
        ]
    },
    {
        id: "bosch-2023",
        role: "Software Engineer Intern",
        organization: "Robert Bosch",
        period: "May to August 2023",
        outcome: "Automated parking ECU configuration updates, reducing the process from two hours to five minutes.",
        logo: {
            src: Bosch,
            alt: "Bosch"
        },
        details: [
            "Formulated a program to revolutionize GM's automated parking Electronic Control Units (ECU) data analysis. Used Python to automate process, generating XML trees, and organizing data into dedicated folders, attaining a remarkable runtime of ~105 milliseconds for processing over 50 files of data.",
            "Developed a program to automate the process of generating and updating the ECU's configuration files, reducing the time taken to update the configuration files from 2 hours to 5 minutes.",
            "Engineered a inventory management system for EPS (Parking) department, streamlining tracking and resource allocation for over 50 items and 15+ benches. Pioneered a robust database for seamless addition, removal, and conjoining of benches, elevating operational efficiency based on SQL project.",
            "Designed a visual model using Stateflow to conceptualize and analyze the OneParking feature for potential integration in Bosch-affiliated vehicles. OneParking disrupts conventional approach by consolidating 8-12 ECUs into one centralized ECU, optimizing signal transmission, and data efficiency throughout vehicle."
        ]
    },
    {
        id: "bosch-2022",
        role: "Software Engineer Intern",
        organization: "Robert Bosch",
        period: "May to August 2022",
        outcome: "Modeled vehicle lighting in Simulink and documented more than 40 customer requirements.",
        logo: {
            src: Bosch,
            alt: "Bosch"
        },
        details: [
            "Collaborated with software architects to design and visualize analytical solutions using Simulink MATLAB, building logic-based diagrams. Constructed a running program to simulate LED lights charges in a car, achieving a remarkable ~5% improvement in energy efficiency compared to previous model.",
            "Developed an innovative PremiumTorque adaptation applying real-time steering wheel torque data to calculate optimal steering angles, resulting in a ~15% increase in precision of vehicle turning points, boosting overall driving performance, and improving ride satisfaction for the user.",
            "Authored and summarized system and software requirements in DOORs, capturing over 40 customer specifications. Demonstrated proficiency in testing application with real-time technology, carrying out in CANoe to simulate a car and assess software requirements functionality."
        ]
    },
    {
        id: "stem1-2021",
        role: "Coding Instructor",
        organization: "STEM1",
        period: "June to November 2021",
        outcome: "Designed a programming curriculum and mentored more than 30 students.",
        logo: {
            src: Stem,
            alt: "Stem"
        },
        details: [
            "Designed and implemented a comprehensive curriculum for Python, Java, and Scratch, enhancing student understanding of programming fundamentals and logic.",
            "Mentored a group of 30+ children (ages 9-15) in Java, Python, and Scratch, fostering programming understanding and logic generating a simple calculator program: add, subtract, multiple, and divide.",
            "Orchestrated targeted outreach strategies, driving an ~8% increase in company's website traffic and expanding community presence."
        ]
    }
];
