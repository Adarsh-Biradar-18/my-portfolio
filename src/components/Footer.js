function Footer() {
  return (
    <footer 
      style={{
        background: "#1d2b64",
        color: "white",
        textAlign: "center",
        padding: "20px",
        marginTop: "30px"
      }}
    >
      <p style={{ margin: 0, fontSize: "1.1rem" }}>
        🚀 "Code, Coffee, and Consistency — that’s the secret to success!" ☕💻
      </p>
      <small>© {new Date().getFullYear()} Adarsh | Built with ❤️ using React</small>
    </footer>
  );
}

export default Footer;
