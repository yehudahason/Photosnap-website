import { NavLink } from "react-router-dom";
import Footer2 from "./Footer2";

const socialLinks = [
  ["Facebook", "facebook"],
  ["Twitter", "twitter"],
  ["Pinterest", "pinterest"],
  ["Instagram", "instagram"],
  ["YouTube", "youtube"],
];

export default function Footer() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <footer className="footer">
      <div className="footer-con">
        <div className="footer-logo">
          <img
            src={baseUrl + "assets/shared/desktop/logo_white.svg"}
            alt="Photosnap"
          />
          <span className="contrast-label" aria-hidden="true">Photosnap</span>
        </div>

        <ul className="social-links" aria-label="Social links">
          {socialLinks.map(([name, file]) => (
            <li key={file}>
              <a role="link" aria-disabled="true" aria-label={name}>
                <img src={baseUrl + `assets/shared/desktop/${file}.svg`} alt="" />
                <span className="contrast-label" aria-hidden="true">{name}</span>
              </a>
            </li>
          ))}
        </ul>

        <nav aria-label="Footer">
          <ul className="footer-nav-list">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/stories">Stories</NavLink></li>
            <li><NavLink to="/features">Features</NavLink></li>
            <li><NavLink to="/pricing">Pricing</NavLink></li>
          </ul>
        </nav>

        <a role="link" aria-disabled="true" className="footer-invite-btn">
          GET AN INVITE
          <img
            src={baseUrl + "assets/shared/desktop/arrow.svg"}
            alt=""
            className="arrow"
          />
        </a>

        <p className="copyright">Copyright 2019. All Rights Reserved</p>
      </div>
      <Footer2 />
    </footer>
  );
}
