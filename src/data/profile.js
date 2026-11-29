import portrait from '../assets/profile.jpg';
import aboutImage from '../assets/about.jpg';
import resume from '../assets/Ogirala_Saketh_Resume.pdf';
import { handGestureFocus } from './focus';
import Linkedin from '../assets/linkedin.png';
import Github from '../assets/github.png';
import Instagram from '../assets/instagram.png';
import Mail from '../assets/email.png';

export const profile = {
    name: "Saketh Ogirala",
    headline: "Junior at The University of Michigan",
    portrait: portrait,
    aboutImage: aboutImage,
    resume: resume,
    bio: [
        "My name is Saketh Ogirala, and I am an ambitious Computer Science student at the University of Michigan, poised to graduate in May 2025. My academic journey has been rich with diverse coursework, providing me with a robust understanding of essential computer science disciplines such as Introduction to AI, Web Systems, Computer Organization, Data Structures, and Algorithms.",
        "My passion for technology and innovation has driven me to undertake several ambitious projects that showcase my technical prowess and creativity. I have experience working with a variety of programming languages, including Python, C++, React.js and have developed a strong foundation in software development and data analysis. Among these, I have meticulously designed and developed a precise Instagram clone, mirroring its functionality and user experience, to deepen my understanding of modern web applications and social media dynamics.",
        handGestureFocus,
        "The combination of my rigorous education and practical project experience has equipped me with a strong theoretical foundation and valuable hands-on skills. This preparation enhances my ability to tackle complex challenges and make significant contributions to the technology sector."
    ],
    contacts: [
        {
            href: "mailto:sogirala@umich.edu",
            label: "Email",
            icon: Mail
        },
        {
            href: "https://www.linkedin.com/in/saketh-ogirala-7b6080222/",
            label: "LinkedIn",
            icon: Linkedin
        },
        {
            href: "https://github.com/sakethogirala",
            label: "GitHub",
            icon: Github
        },
        {
            href: "https://www.instagram.com/saketh_ogirala/",
            label: "Instagram",
            icon: Instagram
        }
    ]
};
