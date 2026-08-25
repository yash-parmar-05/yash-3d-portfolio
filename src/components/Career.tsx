import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Trainee</h4>
                <h5>Digitaltaks Tech LLP</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Aug 2026 – Present. Hands-on full-stack development working with
              modern JavaScript, React.js, Node.js, and database technologies to
              build responsive web applications.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer Intern</h4>
                <h5>ITHub Software Solutions</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Jan 2026 – Mar 2026. Developed responsive user interfaces, integrated
              web components, and worked with modern web technologies and frontend
              frameworks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Application</h4>
                <h5>MKBU University, Bhavnagar</h5>
              </div>
              <h3>2023–26</h3>
            </div>
            <p>
              Duration: 2023 – 2026 | CGPA: 7.27. Comprehensive coursework in
              computer science, software development, database systems, and web
              technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary School</h4>
                <h5>Shree Sahajanand Gurukul, Akvada</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed in 2023 with 80% marks. Strong foundation in mathematics,
              science, and computer concepts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
