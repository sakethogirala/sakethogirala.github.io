import React from 'react';
import '@react-pdf-viewer/core/lib/styles/index.css';
import { profile } from '../data/profile';
import { skillGroups } from '../data/focus';
import {
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
    Box,
} from '@chakra-ui/react'

function Resume() {
    return (
        <section id="resume" className="container text-center my-5">
            <h2 className="mb-4">Resume</h2>
            <hr/>
            <Accordion  allowMultiple mb={4}>
                {skillGroups.map(({ title, items }) => (
                    <AccordionItem key={title}>
                        <h2>
                            <AccordionButton>
                                <Box as='span' flex='1' textAlign='center'>
                                    {title}
                                </Box>
                                <AccordionIcon />
                            </AccordionButton>
                        </h2>
                        <AccordionPanel pb={4}>
                            {items.join(', ')}
                        </AccordionPanel>
                    </AccordionItem>
                ))}
            </Accordion>
            <iframe id="resumeFrame"
                src={profile.resume}
                style={{ border: 'none' }}
                title={`${profile.name}'s Resume`}
                aria-label={`Resume of ${profile.name}`}>
            </iframe>
        </section>
    );
}

export default Resume;
