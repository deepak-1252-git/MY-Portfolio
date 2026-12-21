import React from 'react'
import {
    MonitorCog, BriefcaseBusiness, Database, Code2, Settings, Brain,
} from "lucide-react";

import './SkillsCard.css'

const skills = [
    {
        icon: MonitorCog,
        title: "Frontend",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Bootstrap",
            "Tailwind CSS",
            "React.js (Vite)",
        ],
    },
    {
        icon: BriefcaseBusiness,
        title: "Backend",
        technologies: [
            "Node.js",
            "Express.js",
            "RESTful APIs",
            "JWT",
            "Flask",
        ],
    },
    {
        icon: Database,
        title: "Database",
        technologies: ["MongoDB", "MySQL"],
    },
    {
        icon: Code2,
        title: "Programming Languages",
        technologies: ["C", "C++", "Python"],
    },
    {
        icon: Settings,
        title: "Tools & Deployment",
        technologies: [
            "Git",
            "GitHub",
            "Postman",
            "Vercel",
            "Render",
            "Linux",
            "VPS Deployment",
        ],
    },
    {
        icon: Brain,
        title: "Generative AI",
        technologies: [
            "ChatGPT",
            "Claude",
            "AI-assisted Development",
            "Technical Documentation",
        ],
    },
];

const SkillsCard = () => {
    return (
        <>
            <div className="skills-stack">

                {skills.map((skill, index) => (
                    <div className="skills-card">
                        <div className="skills-icon-container">

                        { <skill.icon size={40} />}

                        </div>

                      <h1>{skill.title}</h1>

                        <div className="skills-tech">
                            {skill.technologies.map((tech)=>(
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default SkillsCard
