import React from 'react'
import './Hero.css'
const Hero = () => {
    return (
        <section id='hero' className='hero-section'>
            <div className="hero-content">

                <p className="hero-greeting">Hello, I'm</p>

                <h1>
                    Deepak <span>Bairwa</span>
                </h1>

                <h2>MERN Stack Developer</h2>

                <p className="hero-description">
                    I build responsive and scalable web applications using modern
                    technologies. Passionate about learning and creating real-world
                    solutions.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="btn-primary">
                        View My Projects
                    </a>

                    <a href="#contact" className="btn-secondary">
                        Contact Me
                    </a>
                </div>

            </div>

            <div className="hero-image">
                <div className="image-circle">
                    <img src="src\assets\image.png" alt="me" />
                </div>
            </div>
        </section>
    )
}

export default Hero
