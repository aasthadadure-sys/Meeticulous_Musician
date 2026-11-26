import { NavLink, Link } from "react-router-dom";
export default function Navbar() {
  const closeMenu = () => {
    const menu = document.getElementById("meeticulousNav");
    if (menu?.classList.contains("show")) window.bootstrap?.Collapse.getOrCreateInstance(menu).hide();
  };
  return <nav className="navbar navbar-expand-lg navbar-dark site-nav fixed-top">
    <div className="container">
      <Link className="navbar-brand" to="/" onClick={closeMenu}><i className="bi bi-music-note-beamed"/> Meeticulous</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#meeticulousNav" aria-controls="meeticulousNav" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"/></button>
      <div className="collapse navbar-collapse" id="meeticulousNav">
        <div className="navbar-nav ms-auto align-items-lg-center">
          <NavLink end className="nav-link" to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink className="nav-link" to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink className="nav-link" to="/classes" onClick={closeMenu}>Classes</NavLink>
          <NavLink className="nav-link" to="/instructors" onClick={closeMenu}>Instructors</NavLink>
          <Link className="btn btn-purple nav-join ms-lg-3" to="/join" onClick={closeMenu}>Join a Class</Link>
        </div>
      </div>
    </div>
  </nav>;
}