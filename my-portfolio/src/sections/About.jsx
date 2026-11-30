import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <span>A LITTLE ABOUT ME</span>
        <h2>About <span>Me</span></h2>
        <p>
          Get to know me, my interests, and what
          drives me as a developer.
        </p>
      </div>

      <div className="about-card">

        {/* <div className="about-icon">♙</div> */}

        <div className="about-details">
          <h3>Passionate Developer, Lifelong Learner</h3>

          <p>
            I'm an Information Science and Engineering
            graduate passionate about frontend and
            full-stack development. I enjoy creating
            user-friendly web applications and
            transforming ideas into practical solutions.
          </p>

          <p>
            I love exploring new technologies,
            improving my problem-solving skills,
            and writing clean code. I'm eager to
            apply my knowledge, collaborate with
            talented teams, and grow as a software developer.
          </p>

          <div className="about-tags">
            <span>⌘ Web Development</span>
            <span>♧ Creative Thinking</span>
            <span>◎ Continuous Learning</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;