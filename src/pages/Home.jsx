import { Link } from 'react-router-dom'
import './Home.css'

const skills = ["HTML5", "CSS3", "JavaScript", "React"]

function Home() {
  return (
    <main className="home">
      <div className="home-glow" />
      <div className="home-content">
        <p className="home-greeting">HI THERE, WELCOME TO MY PORTFOLIO</p>
        <h1 className="home-name">
          I'm <span className="home-name-highlight">Argana Rafif</span>
        </h1>
        <p className="home-tagline">Frontend Developer · Modern Idea & Creative Web Experiences</p>
        <p className="home-description">
          Saya adalah seorang pengembang web yang bersemangat dalam menciptakan
          antarmuka yang bersih, modern, dan responsif. Fokus saya adalah
          menghadirkan pengalaman pengguna yang optimal melalui kode yang rapi
          dan desain yang intuitif.
        </p>
        <div className="home-buttons">
          <Link to="/project" className="btn btn-primary">Lihat Project</Link>
          <Link to="/contact" className="btn btn-secondary">Hubungi Saya</Link>
        </div>
        <div className="home-skills">
          {skills.map((skill) => (
            <span key={skill} className="skill-badge">{skill}</span>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Home
