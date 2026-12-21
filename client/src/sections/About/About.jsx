import React from 'react'
import { Brain, GraduationCap, MonitorSmartphone, Settings, UserRoundPen } from 'lucide-react';

import ContactInfo from '../../componants/ContactInfo/ContactInfo';

import './About.css'

const About = () => {
  return (
    <section id='about' className='about-Section'>
      <div className="about-bio">

        <div className="about-img">
          <div className="about-img-shap">

            <img src="/src/assets/image.png" alt="me" />

          </div>
        </div>

        <div className="about-description">
          <h1>About Me</h1>
          <p>I'm Deepak Bairwa, a MERN Stack Developer passionate about building responsive and real-world web applications. I have hands-on experience with MongoDB, Express.js, React.js, and Node.js. Currently, I'm also learning Machine Learning to expand my technical skills and explore AI-driven solutions.</p>
        </div>
      </div>

      <div className="about-contactInfo">
        <ContactInfo />
      </div>

      <div className="about-education-container">
        <div className="about-education-heading">
          <GraduationCap className='about-icon' />
          <h1>Education</h1>
        </div>

        <div className="about-education-detail">
          <h3>B.Tech Computer Science & Engineering <span>2024-2028</span></h3>
          <p>BIKANER TECHNICAL UNIVERSITY</p>
        </div>

      </div>

      <div className="about-education-container">
        <div className="about-education-heading">

          <Settings className='about-icon' />
          <h1>What I Do</h1>

        </div>

        <div className="about-card-container">

          <div className="about-whatido-card">
            <div className="icon-container">
              <MonitorSmartphone className='card-icon' />
            </div>
            <h2>Web Development</h2>
            <p>Build responsive <span>web apps</span></p>
          </div>

          <div className="about-whatido-card">
            <div className="icon-container">
              <Brain className='card-icon' />
            </div>
            <h2>Problem Solving</h2>
            <p>Find efficient <span>solution</span></p>
          </div>

          <div className="about-whatido-card">
            <div className="icon-container">
              <UserRoundPen className='card-icon' />
            </div>
            <h2>Continuous Learning</h2>
            <p>Stay updated with <span>new technologies</span></p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
