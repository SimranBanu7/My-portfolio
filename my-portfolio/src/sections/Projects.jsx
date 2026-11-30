import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Task Management System",
    description:
      "Developed a full-stack task manager with CRUD functionality to create, assign, update, delete and track tasks. Used PostgreSQL for structured data storage and designed a responsive, easy-to-use interface.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/SimranBanu7/TaskManagementApp",
    demo: "https://task-managing-app-mern.netlify.app",
  },
  {
    number: "02",
    title: "QuizApp – Online Quiz Management System",
    description:
      "Built an interactive quiz application with dynamic question management and multiple-choice questions. Added automatic score calculation with instant results and stored quiz data in MongoDB.",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/SimranBanu7/QuizApp",
    demo: "https://techiequizapp.netlify.app",
  },
  {
    number: "03",
    title: "EEG-Based Braille Interviewing System & Cognitive Ability Assessment",
    description:
      "Designed a system that reads EEG brain signals and converts them into Braille output to help visually impaired people communicate. Applied signal processing and ML classification techniques to map EEG patterns to Braille characters. Also built an ML model to assess cognitive ability using data preprocessing, feature engineering and model evaluation.",
    technologies: ["Python", "JavaScript", "Machine Learning"],
    github: null,
    demo: null,
    achievement:
      "Won Best Social Awareness Project and Best Project of the Department at Nirmana 2.0.",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <span className="projects-subtitle">MY WORK</span>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p>
          Here are some of the projects I've worked on,
          showcasing my skills and practical experience.
        </p>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <span className="project-number">
              {project.number}
            </span>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {/* {project.achievement && (
              <p className="project-achievement">
                🏆 {project.achievement}
              </p>
            )} */}

            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;