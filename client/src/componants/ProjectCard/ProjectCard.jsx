import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import "./ProjectCard.css";

import spotify from "../../assets/spotify.png";
import jwt from "../../assets/jwt.png";
import chat from "../../assets/chat.png";
import docs from "../../assets/docs.png";

const projects = [
  {
    title: "Spotify Clone",
    description:
      "A responsive web application inspired by Spotify with playback controls, playlists, volume control and seek bar.",
    image: spotify,
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "#",
    github: "#",
  },
  {
    title: "JWT Authentication System",
    description:
      "Secure authentication system with JWT and crypt security, including email OTP verification.",
    image: jwt,
    technologies: ["Node.js", "Express.js", "MongoDB"],
    live: null,
    github: "#",
  },
  {
    title: "Live-Chatting Web App ",
    description:
      "Real-time chat application with user authentication, one-to-one messaging, chat rooms and Socket.IO.",
    image: chat,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "Docs Converter – JPG, PDF, Word etc.",
    description:
      "File conversion web application for converting between JPG, PDF and Word formats with upload and download.",
    image: docs,
    technologies: ["Python", "Flask", "HTML", "CSS"],
    live: "#",
    github: "#",
  },
];

const ProjectCard = () => {

  return (
    <>
      <div className="projects-stack">

        {projects.map((project, index) => (
          <div className="project-card" key={project.title} style={{ "--index": index }}>

            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

            </div>

            <div className="project-links">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo
                  <ExternalLink size={15} />
                </a>
              )}

              <a href={project.github} target="_blank" rel="noreferrer">
                <FaGithub size={16} />
                GitHub
              </a>

            </div>
          </div>

        ))}

      </div>
    </>
  );
};

export default ProjectCard;