import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <div className="contact-cards">
        {/* Email Card */}
        <div className="contact-card">
          <h3>Email</h3>
          <p>adarshbiradar1718@gmail.com</p>
        </div>

        {/* LinkedIn Card */}
        <div className="contact-card">
          <h3>LinkedIn</h3>
          <a 
            href="https://www.linkedin.com/in/adarsh-s-1649482a8" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            My LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
