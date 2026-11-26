import { Link } from "react-router-dom";
export default function Footer() {
  return <footer className="site-footer"><div className="container text-center">
    <Link className="footer-brand" to="/"><i className="bi bi-music-note-beamed"/> Meeticulous</Link>
    <p>Find your rhythm. Play your story.</p>
    <div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><i className="bi bi-instagram"/></a><a href="https://facebook.com" aria-label="Facebook"><i className="bi bi-facebook"/></a><a href="https://youtube.com" aria-label="YouTube"><i className="bi bi-youtube"/></a></div>
    <small>© {new Date().getFullYear()} Meeticulous. All rights reserved.</small>
  </div></footer>;
}