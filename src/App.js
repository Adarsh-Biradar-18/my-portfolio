import './App.css';
import Header from './components/Header';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section 
        style={{
          height: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          color: "white",
          textAlign: "center",
          padding: "0 20px"
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>Hi, I'm Adarsh 👋</h1>
        <p style={{ fontSize: "1.5rem", marginBottom: "30px" }}>Java Full-Stack Developer | React Enthusiast</p>
        <a 
          href="https://github.com/Adarsh-Biradar"
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            padding: "10px 25px",
            background: "#1d2b64",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Check my GitHub
        </a>
        <br></br>
        <a 
  href={require('./assets/resume.pdf')} 
  target="_blank" 
  rel="noopener noreferrer"
  style={{
    padding: "10px 25px",
    background: "#ffd700ff",
    color: "#1d2b64",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    marginLeft: "5px"
  }}
>
  Download Resume
</a>
      </section>

      {/* Header Navbar */}
      <Header />

      {/* About Section */}
      <About />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
