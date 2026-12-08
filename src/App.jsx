import emailjs from '@emailjs/browser'
import './App.css'

function App() {

  // Data Analytics Skills
  const skills = [
    "Microsoft Excel",
    "Python",
    "java",
    "SQL",
    "Power BI",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Scikit-learn",
    "MySQL",
    "Jupyter Notebook",
    "Google Colab"
  ]

  // Projects
  
const projects = [
  {
    title: "AI Agriculture Assistant",

    description:
      "An AI-powered agriculture assistant designed to support farmers with crop analysis, plant disease detection, weather updates, market prices, soil analysis and intelligent farming recommendations.",

    tech:
      "Python, Streamlit, TensorFlow, OpenCV, Pandas, NumPy, SQLite",

    status: "In Progress",

    category: "AI & Machine Learning",

    github: "https://github.com/Rajen2027/agriculture",

    demo: "https://rajen2027-agriculture-app-blgekh.streamlit.app/"
  }
]


  // Education
  const education = [
    {
      year: "2023 - 2027",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Budge Budge Institute of Technology",
      result: "CGPA: 7.07 / 10 (Up to 6th Semester)"
    },
    {
      year: "2021 - 2023",
      degree: "Higher Secondary (Class XII)",
      institution: "Nandigram B.M.T. Siksha Niketan",
      result: "Percentage: 79%"
    },
    {
      year: "2020 - 2021",
      degree: "Secondary (Class X)",
      institution: "Rajaramchak Siksha Niketan",
      result: "Percentage: 91.57%"
    }
  ]
  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_x8orcs7',
      'template_57vwims',
      e.target,
      'yOSYbKWC152SphVMA'
    )
    .then(() => {
      alert('Message sent successfully!');
      e.target.reset();
    })
    .catch((error) => {
      console.error('Email error:', error);
      alert('Failed to send message. Please try again.');
    });
  };
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Rajendra<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Training</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <img
            src="/profile.jpg"
            alt="Rajendra Prasad Das"
            className="profile-img"
          />

          <p className="intro">HELLO, I'M</p>

          <h1>Rajendra Prasad Das</h1>

          <h2>
            Aspiring <span>Data Analyst</span>
          </h2>

          <p className="description">
            B.Tech Computer Science Engineering student
            passionate about Data Analytics, Python,
            SQL and Data Visualization.

            I enjoy analyzing datasets, identifying patterns
            and converting raw data into meaningful insights.

            Currently seeking Data Analyst Internship
            and Fresher Job opportunities.
          </p>

          <div className="hero-buttons">
            <a
  href="https://github.com/Rajen2027"
  target="_blank"
  rel="noreferrer"
  className="secondary-btn"
>
  GitHub Profile
</a>

<a
  href="https://www.linkedin.com/in/rajendra-prasad-das-872283309/"
  target="_blank"
  rel="noreferrer"
  className="secondary-btn"
>
  LinkedIn Profile
</a>
            <a href="#projects" className="primary-btn">
              Explore My Work
            </a>

            <a href="/resume.pdf"
              download="Rajendra_Prasad_Das_CV.pdf"
              className="secondary-btn">
              Download Resume
            </a>

          </div>

        </div>

      </section>

      {/* About Section */}
      <section className="section" id="about">

        <p className="section-subtitle">
          GET TO KNOW ME
        </p>

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <div className="about-card">

          <p>
            Hello! I am Rajendra Prasad Das, a B.Tech
            Computer Science and Engineering student
            at Budge Budge Institute of Technology.

            I am passionate about Data Analytics,
            data visualization, data interpretation
            and problem-solving.

            I have learned Microsoft Excel, Python,
            SQL, Power BI, Pandas, NumPy, Matplotlib
            and Seaborn.

            I also have knowledge of Scikit-learn,
            MySQL and Exploratory Data Analysis.

            I enjoy working with datasets, discovering
            patterns and generating meaningful insights.

            My career objective is to become a Data Analyst
            and contribute to data-driven decision-making.
          </p>

        </div>

      </section>

      {/* Skills Section */}
      <section className="section" id="skills">

        <p className="section-subtitle">
          WHAT I KNOW
        </p>

        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>

        <div className="skills-container">

          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>

              <div className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3>{skill}</h3>

            </div>
          ))}

        </div>

      </section>

      {/* Education Section */}
      <section className="section" id="education">

        <p className="section-subtitle">
          MY ACADEMIC JOURNEY
        </p>

        <h2 className="section-title">
          My <span>Education</span>
        </h2>

        <div className="education-container">

          {education.map((item, index) => (
            <div className="education-card" key={index}>

              <span className="education-year">
                {item.year}
              </span>

              <h3>{item.degree}</h3>

              <p>{item.institution}</p>

              <p>{item.result}</p>

            </div>
          ))}

        </div>

      </section>

      {/* Projects Section */}
      <section className="section" id="projects">

        <p className="section-subtitle">
          MY DATA ANALYTICS WORK
        </p>

        <h2 className="section-title">
          My <span>Projects</span>
        </h2>

        <div className="projects-container">

          
{projects.map((project, index) => (
  <div className="project-card" key={project.title}>

    <div className="project-top">
      <span>
        PROJECT {String(index + 1).padStart(2, "0")}
      </span>

      <span className="project-status">
        {project.status}
      </span>
    </div>

    <p className="project-tech">
      {project.category}
    </p>

    <h3>{project.title}</h3>

    <p>{project.description}</p>

    <div className="project-tech">
      <strong>Technologies:</strong>
      <br />
      {project.tech}
    </div>

    <div className="project-actions">
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="secondary-btn"
      >
        GitHub ↗
      </a>

      <a
        href={project.demo}
        target="_blank"
        rel="noreferrer"
        className="primary-btn"
      >
        Live Demo ↗
      </a>
    </div>

  </div>
))}


        </div>

      </section>

      {/* Training Section */}
      <section className="section" id="certifications">

        <p className="section-subtitle">
          PROFESSIONAL LEARNING
        </p>

        <h2 className="section-title">
          Training & <span>Certifications</span>
        </h2>

        <div className="education-container">

          <div className="education-card">

            <span className="education-year">
              Infosys
            </span>

            <h3>
              Microsoft Azure Training
            </h3>

            <p>
              AZ-901 and AZ-301 Certified Training
            </p>

            <p>
              Completed training as mentioned in my resume.
            </p>

          </div>

        </div>

      </section>

      {/* Career Objective */}
      <section className="section">

        <p className="section-subtitle">
          CAREER OBJECTIVE
        </p>

        <h2 className="section-title">
          My <span>Career Goal</span>
        </h2>

        <div className="about-card">

          <p>
            I am a fresher actively looking for
            Data Analyst Internship and entry-level
            job opportunities where I can apply my
            analytical skills, learn new technologies
            and contribute to real-world data projects.
          </p>

        </div>

      </section>

      {/* Contact Section */}
      <section className="section" id="contact">

        <p className="section-subtitle">
          LET'S CONNECT
        </p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          I am open to Data Analyst internship
          opportunities and fresher positions.
          Feel free to contact me.
        </p>

<form
  className="contact-form"
  onSubmit={handleSubmit}
>
  <input
    type="hidden"
    name="_subject"
    value="New Portfolio Contact Message"
  />

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
  />

  <textarea
    name="message"
    placeholder="Write your message..."
    rows="5"
    required
  />

  <button type="submit" className="primary-btn">
    Send Message
  </button>
</form>

        <div className="contact-container">

          <a
            href="tel:+919641461347"
            className="contact-card"
          >
            <span>PHONE</span>
            <h3>+91 9641461347</h3>
          </a>

          <a
            href="mailto:rajen8653@gmail.com"
            className="contact-card"
          >
            <span>EMAIL</span>
            <h3>rajen8653@gmail.com</h3>
          </a>

          <a
            href="https://github.com/Rajen2027"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>GITHUB</span>
            <h3>Rajen2027</h3>
          </a>

          <a
            href="https://www.linkedin.com/in/rajendra-prasad-das-872283309/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>LINKEDIN</span>
            <h3>My LinkedIn Profile</h3>
          </a>

          <div className="contact-card">
            <span>LOCATION</span>
            <h3>Kolkata, West Bengal</h3>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="footer">

        <a href="#home" className="logo">
          Rajendra<span>.</span>
        </a>

        <p>
          © 2026 Rajendra Prasad Das. All Rights Reserved.
        </p>

        <a href="#home" className="back-top">
          Back to Top ↑
        </a>

      </footer>

    </div>
  )
}

export default App
