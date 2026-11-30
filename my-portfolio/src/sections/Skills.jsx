import React from "react";
import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Redux"]
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "REST APIs"]
    },
   
    {
      title: "Programming & Tools",
      skills: ["Java","Git", "GitHub", "VS Code"]
    },
     {
      title: "Database",
      skills: ["MongoDB", "PostgreSQL", "MySQL"]
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-heading">
        <span>MY TECHNICAL EXPERTISE</span>
        <h2> My <span>Skills</span></h2>
        <p>
          Technologies and tools I use to build
          responsive and user-friendly applications.
        </p>
      </div>

      <div className="skills-container">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill, i) => (
                <span className="skill-item" key={i}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;