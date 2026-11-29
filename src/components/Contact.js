import { Box, useColorMode } from '@chakra-ui/react';
import { profile } from '../data/profile';

function Contact() {
    const { colorMode } = useColorMode(); 

    const borderColor = colorMode === "light" ? "gray.400" : "whiteAlpha.600"; 

    return (
        <section id="contact" className="container text-center my-5">
            <h2 className="mb-4">Contact</h2>
            <hr />
            <p>Feel free to connect with me and explore my platforms!</p>
            <div
                className="flex-row contact-icons"
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 'var(--space-6)',
                    flexWrap: 'nowrap',
                    overflowX: 'auto', 
                }}
            >
                {profile.contacts.map(({ href, label, icon }) => (
                    <Box
                        key={label}
                        as="a"
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        border="2px solid"
                        borderColor={borderColor}
                        borderRadius="md"
                        p={4}
                        bg="white"
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="80px"
                        height="80px"
                        _hover={{ transform: 'scale(1.005)', transition: 'var(--duration-transition)' }}
                    >
                        <img src={icon} alt={label} style={{ maxWidth: '100%', maxHeight: '100%' }} />
                    </Box>
                ))}
            </div>
        </section>
    );
}

export default Contact;
