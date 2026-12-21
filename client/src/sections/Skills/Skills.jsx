import React from 'react'

import SkillsCard from '../../componants/SkillsCard/SkillsCard'

import './Skills.css'

const Skills = () => {
    return (
        <section id='skills' className="skills-section">
            <div className="projects-heading">
                <h1>My Skills</h1>
                <p>Technologies and tools I work with.</p>
            </div>

            <SkillsCard/>

        </section>
    )
}

export default Skills
