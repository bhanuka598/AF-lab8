import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} AF Labs. All rights reserved.</p>
        <div className="footer-socials">
          <a href="#twitter">Twitter</a>
          <a href="#github">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
