import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

function App() {
  return (
    <div className="App">
      <h1>Hello, World!</h1>
      <h2>This is my portfolio</h2>
      <ul>
        <li><a href={"#about"}>About</a></li>
        <li><a href={"#contact"}>Contact</a></li>
        <li><a href={"#hero"}>Hero</a></li>
        <li><a href={"#projects"}>Projects</a></li>
        <li><a href={"#skills"}>Skills</a></li>
      </ul> 
      {/* Add components for About, Contact, Hero, Projects, and Skills here */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;