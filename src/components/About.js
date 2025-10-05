import { FaJava, FaHtml5, FaCss3Alt, FaJsSquare, FaDatabase } from "react-icons/fa";
import { SiSpringboot, SiHibernate } from "react-icons/si";
import profileImage from '../assets/pic.jpg';

function About() {
  return (
    <section 
      id="about" 
      style={{ 
        padding: "50px", 
        textAlign: "center", 
        background: "linear-gradient(135deg, #1d2b64, #f8cdda)", 
        color: "white" 
      }}
    >
      {/* Profile Image */}
      <img 
        src={profileImage} 
        alt="Adarsh" 
        style={{ 
          width: "150px", 
          borderRadius: "50%", 
          marginBottom: "20px", 
          border: "4px solid white" 
        }}
      />

      {/* About Text */}
      <h2 style={{ fontSize: "2rem", marginBottom: "10px" }}>About Me</h2>
      <p style={{ maxWidth: "600px", margin: "0 auto 30px", fontSize: "1.1rem" }}>
        Hi, I'm <strong>Adarsh</strong>. I'm a full-stack developer skilled in 
        Java, Spring Boot, and modern frontend technologies. I love creating 
        scalable, efficient, and visually appealing applications.
      </p>

      {/* Skills */}
      <h3 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>My Skills</h3>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px" }}>
        
        <div style={skillBox}><FaJava size={40} /> <span>Java</span></div>
        <div style={skillBox}><FaDatabase size={40} /> <span>SQL</span></div>
        <div style={skillBox}><FaHtml5 size={40} /> <span>HTML</span></div>
        <div style={skillBox}><FaCss3Alt size={40} /> <span>CSS</span></div>
        <div style={skillBox}><FaJsSquare size={40} /> <span>JavaScript</span></div>
        <div style={skillBox}><SiHibernate size={40} /> <span>Hibernate</span></div>
        <div style={skillBox}><SiSpringboot size={40} /> <span>Spring Boot</span></div>

      </div>
    </section>
  );
}

// Reusable skill box styling
const skillBox = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  background: "rgba(255, 255, 255, 0.1)",
  padding: "15px",
  borderRadius: "12px",
  width: "120px",
  transition: "0.3s",
  cursor: "pointer"
};

export default About;
