import React from 'react'
import ProjectCard from '../../componants/ProjectCard/ProjectCard'

import './Projects.css'

const Projects = () => {
  return (
    <section id='projects' className='projects-section'>
        <div className="projects-heading">
            <h1>My Projects</h1>
            <p>Here are some of the projects i have built so far.</p>
        </div>

        <ProjectCard/>

    </section>
  )
}

export default Projects
