import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Hi, I'm [Your Name]</h1>
        <p className="hero-subtitle">Web Developer | Designer | Creator</p>
        <p className="hero-description">
          I build beautiful and functional web applications with modern technologies.
        </p>
        <a href="#projects" className="cta-button">View My Work</a>
      </div>
    </section>
  );
}

export default Hero;
