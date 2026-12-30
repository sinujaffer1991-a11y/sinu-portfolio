function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name">Sinu Seriya</p>
      <p>Frontend Developer Intern | Nilambur, Malappuram, Kerala</p>
      <p>
  <a
    href="https://github.com/sinujaffer1991-a11y"
    target="_blank"
    rel="noreferrer"
    className="footer-link"
  >
    GitHub
  </a>
  {" | "}
<a
  href="https://www.linkedin.com/in/sinu-jaffer-534869456"
  target="_blank"
  rel="noreferrer"
  className="footer-link"
>
  LinkedIn
</a>
     </p>
      <p>© {new Date().getFullYear()} Sinu Seriya. All rights reserved.</p>
    </footer>
  );
}

export default Footer;