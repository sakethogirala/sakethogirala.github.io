import { Tabs, TabList, TabPanels, Tab, TabPanel } from '@chakra-ui/react';
import { projects } from '../data/projects';

function Projects() {
    return (
        <section id="portfolio" className="container text-center my-5">
            <h2 className="mb-4">Projects/Portfolio</h2>
            <hr />
            <Tabs isFitted variant="soft-rounded" colorScheme="blue" zIndex={1}>
                <TabList mb="1em">
                    {projects.map(({ id, title }) => <Tab key={id}>{title}</Tab>)}
                </TabList>
                <TabPanels>
                    {projects.map(({ id, title, video, details }) => (
                        <TabPanel key={id}>
                            <article className="mb-5">
                                <h3>{title}</h3>
                                <hr />
                                <div className="flex flex-row items-center space-x-4">
                                    {video && <VideoComponent videoSrc={video} />}
                                    <div className="text-details">
                                        <div className="additional-info">
                                            <ul>
                                                {details.map((detail) => (
                                                    <ProjectDetail key={typeof detail === 'string' ? detail : detail.link.href} detail={detail} />
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </TabPanel>
                    ))}
                </TabPanels>
            </Tabs>
        </section>
    );
}

function ProjectDetail({ detail }) {
    if (typeof detail === 'string') {
        return <li>{detail}</li>;
    }

    const { text, link } = detail;
    const external = !link.href.startsWith('#');

    return (
        <li>
            {text}
            <a href={link.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                <u>{link.label}</u>
            </a>
        </li>
    );
}

function VideoComponent({ videoSrc }) {
    return (
        <div>
            <video width="800" height="450" controls>
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
    );
}

export default Projects;
