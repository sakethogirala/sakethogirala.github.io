import React from 'react';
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
    return (
        <ChakraProvider theme={theme}>
            <SiteNavigation />
            <main id="site-content">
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
