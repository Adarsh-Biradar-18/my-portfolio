import { Link } from "react-scroll";

function Header() {
  return (
    <header 
      style={{
        background: "#1d2b64",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >
      <h2 style={{ margin: 0, color:"white" }}>My Portfolio</h2>
      
      <nav>
        <Link to="about" smooth={true} duration={500} style={linkStyle}>About</Link>
        <Link to="skills" smooth={true} duration={500} style={linkStyle}>Skills</Link>
        <Link to="contact" smooth={true} duration={500} style={linkStyle}>Contact</Link>
      </nav>
    </header>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  marginLeft: "20px",
  fontSize: "1rem",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Header;
  