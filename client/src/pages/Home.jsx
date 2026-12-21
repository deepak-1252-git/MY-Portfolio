import Navbar from "../componants/Navbar/Navbar";
import Footer from "../componants/Footer/Footer";

import Hero from "../sections/Hero/Hero";
import About from "../sections/About/About";
import Skills from "../sections/Skills/Skills";
import Projects from "../sections/Projects/Projects";
import Contact from "../sections/Contact/Contact";

const Home = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero/>
                <About/>
                <Skills/>
                <Projects/>
                <Contact/>
            </main>
            <Footer/>
        </>
    );
};

export default Home;