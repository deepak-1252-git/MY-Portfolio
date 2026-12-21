import React from 'react'

import ContactInfo from '../../componants/ContactInfo/ContactInfo'
import ContactCard from '../../componants/ContactCard/ContactCard'

import './Contact.css'

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="projects-heading">
                <h1>Get In Touch</h1>
                <p>Feel free to reach out for colloborations, opportunities or just to say hi!</p>
            </div>
            <div className="contact-container">
                <div className="about-contactInfo" style={{gridTemplateColumns:"1fr" , paddingTop:"0"}}>
                    <ContactInfo />
                </div>
                <ContactCard />
            </div>
        </section>
    )
}

export default Contact
