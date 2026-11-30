import "./Education.css";

const educationDetails = [
  {
    degree: "Bachelor of Engineering",
    field: "Information Science and Engineering",
    institution: "Visvesvaraya Technological University (VTU)",
    duration: "2022 – 2025",
  },
  {
    degree: "Diploma",
    field: "Computer Science and Engineering",
    institution: "DRR Government Polytechnic, Davangere",
    duration: "2019 – 2022",
  },
];

function Education() {
  return (
    <section className="education" id="education">
      <div className="education-heading">
        <span className="education-subtitle">MY JOURNEY</span>
        <h2>
          Education <span>& Learning</span>
        </h2>
        <p>
          My academic background and educational journey.
        </p>
      </div>

      <div className="education-container">
        {educationDetails.map((item, index) => (
          <div className="education-card" key={index}>
            <div className="education-icon">🎓</div>

            <div className="education-details">
              <span className="education-duration">
                {item.duration}
              </span>

              <h3>{item.degree}</h3>

              <h4>{item.field}</h4>

              <p>{item.institution}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;