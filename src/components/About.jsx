import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <p>
          I'm a passionate web developer with experience in building modern, 
          responsive web applications. I love turning complex problems into 
          simple, beautiful, and intuitive designs.
        </p>
        <div className="skills">
          <h3>Skills</h3>
          <ul className="skills-list">
            <li>React.js</li>
            <li>JavaScript (ES6+)</li>
            <li>HTML5 & CSS3</li>
            <li>Responsive Design</li>
            <li>Git & GitHub</li>
            <li>Node.js</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
