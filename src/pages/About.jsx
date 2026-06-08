import './About.css'

const softwareSkills = ["HTML", "CSS", "JS", "React", "canva", "Figma", "capcut"]

const education = [
  { title: "Hidayatunnajah", subtitle: "Pondok Tahfidz Quran", year: "2021 - 2024" },
  { title: "SMA IT HSI Boarding School", subtitle: "Pondok Pesantren Berbasis IT ", year: "2024 - sekarang" }
]

const experiences = [
 { title: "Islamic Knowledge ", subtitle: "Religious Deepening", year: "2021 - 2024" },
  { title: "Web Developer Freelance", subtitle: "Private Project", year: "2024 - Sekarang" },
]

const languages = [
  { name: "Bahasa Indonesia", percent: 100 },
  { name: "English", percent: 75 },
]

function About() {
  return (
    <main className="about">
      <div className="about-container">
        <div className="about-left">
          <p className="about-hello">HELLO, I AM</p>
          <h1 className="about-name">Argana Rafif Maynanto</h1>
          <div className="about-photo-placeholder">
            <span>Foto</span>
          </div>
        </div>
        <div className="about-right">
          <section className="about-section">
            <h2 className="about-section-title">About Me</h2>
            <p className="about-description">
              Saya adalah seorang siswa SMA IT HSI Boarding School yang
              memiliki ketertarikan besar dalam pengembangan web. Saya senang
              belajar teknologi baru dan mengaplikasikannya dalam proyek-proyek
              yang bermanfaat. Dengan semangat yang tinggi, saya terus berkembang
              menjadi seorang frontend developer yang handal.
            </p>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">Software Skills</h2>
            <div className="about-skills">
              {softwareSkills.map((skill) => (
                <span key={skill} className="about-skill-badge">{skill}</span>
              ))}
            </div>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">Education & Experience</h2>
            <div className="about-grid-2-col">
              <div>
                <h3 className="about-subsection-title">Education</h3>
                {education.map((item, i) => (
                  <div key={i} className="about-list-item">
                    <p className="about-item-title">{item.title}</p>
                    <p className="about-item-subtitle">{item.subtitle}</p>
                    <p className="about-item-year">{item.year}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="about-subsection-title">Experience</h3>
                {experiences.map((item, i) => (
                  <div key={i} className="about-list-item">
                    <p className="about-item-title">{item.title}</p>
                    <p className="about-item-subtitle">{item.subtitle}</p>
                    <p className="about-item-year">{item.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">Language Communication</h2>
            <div className="about-languages">
              {languages.map((lang) => (
                <div key={lang.name} className="about-language-item">
                  <div className="about-language-header">
                    <span className="about-language-name">{lang.name}</span>
                    <span className="about-language-percent">{lang.percent}%</span>
                  </div>
                  <div className="about-progress-bar">
                    <div
                      className="about-progress-fill"
                      style={{ width: `${lang.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default About
