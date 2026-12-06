import { useState } from "react";
import "./Styles/ProjectCard.css"

const ProjectCard = ({ title, description, imgUrl, demoUrl, githubUrl, index }) => {
  const [flipped, setFlipped] = useState(false);

  const handleKeyDown = (event) => {
    if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      setFlipped((current) => !current);
    }
  };

  return (
    <div
      className="project-card"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      <div
        className={`project-img-container${flipped ? " is-flipped" : ""}`}
        tabIndex={0}
        role="group"
        aria-label={`${title} project preview. Hover, focus, or tap to flip for details.`}
        onClick={(event) => {
          if (!event.target.closest("a")) setFlipped((current) => !current);
        }}
        onKeyDown={handleKeyDown}
      >
        <div className="project-card-inner">
          <div className="project-card-face project-card-front">
            <img src={imgUrl || "/placeholder.svg"} alt={title} className="project-img" />
            <span className="project-flip-hint" aria-hidden="true">Hover or tap for details ↻</span>
          </div>
          <div className="project-card-face project-card-back">
            <div className="project-content">
              <h4 className="project-title">{title}</h4>
              <span className="project-description">{description}</span>
              <div className="project-links">
                {demoUrl !== "none" && <a href={demoUrl} className="project-link demo-link">
                  <span>🔗</span> Live Demo
                </a>}
                {githubUrl !== "none" && <a href={githubUrl} className="project-link github-link">
                  <span>📁</span> GitHub
                </a>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
