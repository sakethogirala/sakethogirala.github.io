import React, { useEffect, useRef } from 'react';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import SiteNavigation from './components/SiteNavigation';
import About from './components/About';
import Classes from './components/Classes';
import WorkExp from './components/WorkExp';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './motion.css';

const theme = extendTheme({
    styles: {
        global: {
            body: {
                _dark: {
                    bg: 'gray.900',
                    color: 'white',
                },
            },
        },
    },
});

function App() {
    const mainRef = useRef(null);

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(entries => {
            for (const { isIntersecting, target } of entries) {
                if (!isIntersecting) continue;
                target.classList.add('section-revealed');
                observer.unobserve(target);
            }
        }, { threshold: 0.05 });

        mainRef.current.querySelectorAll('section > h2:first-child').forEach(heading => observer.observe(heading));
        return () => observer.disconnect();
    }, []);

    return (
        <ChakraProvider theme={theme}>
            <SiteNavigation />
            <main id="site-content" ref={mainRef}>
                <Header />
                <About />
                <Classes />
                <WorkExp />
                <Projects />
                <Resume />
                <Contact />
            </main>
            <Footer />
        </ChakraProvider>
    );
}

export default App;
