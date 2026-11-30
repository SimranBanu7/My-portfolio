import "./Home.css";
import heroImage from "../assets/hero.png";

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">

        <p className="intro">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Simran Banu</span>
        </h1>

        <h2>Aspiring Software Developer | Full-Stack Developer</h2>

        <p className="description">
         I'm an Information Science graduate passionate about developing 
         responsive and user-friendly web applications. 
         I enjoy solving problems, exploring new technologies,
         and building practical solutions through code. 
         I'm eager to contribute my skills, embrace
         new challenges, and grow as a software developer.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

      </div>

      <div className="home-image">
        <img src={heroImage} alt="My profile" />
      </div>

    </section>
  );
}

export default Home;