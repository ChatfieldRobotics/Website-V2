import { Link } from "react-router-dom";
import { CALENDAR_URL, EMAIL_LINK } from "../data/links";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Outlined Container styled like the "About Us" box */}
        <div className="footer-panel">
          {/* Top Divider / Title */}
          <div className="footer-head">
            <div className="footer-rule"></div>
            <h2 className="footer-title">
              <span>CHATFIELD</span>
              <span className="footer-accent">ROBOTICS</span>
            </h2>
            <div className="footer-rule"></div>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <p className="footer-heading">Follow</p>
              <ul className="footer-list">
                <li>
                  <a
                    className="footer-link"
                    href="https://www.instagram.com/chatfieldrobotics/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="https://www.youtube.com/channel/UCED_kHEcKOkJt5EZ1jsIoRw"
                    target="_blank"
                    rel="noreferrer"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href={EMAIL_LINK}
                    className="footer-link"
                  >
                    Email us
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <p className="footer-heading">Get Involved</p>
              <ul className="footer-list">
                <li>
                  <Link to="/sponsorUs" className="footer-link">
                    Sponsor Us
                  </Link>
                </li>
                <li>
                  <Link to="/sponsors" className="footer-link">
                    Current Sponsors
                  </Link>
                </li>
                <li>
                  <Link to="/donate" className="footer-link">
                    Donate
                  </Link>
                </li>
                <li>
                  <Link to="/programs" className="footer-link">
                    Programs
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <p className="footer-heading">Team 9068</p>
              <ul className="footer-list">
                <li>
                  <a
                    className="footer-link"
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Team Calendar
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="https://www.thebluealliance.com/team/9068"
                    target="_blank"
                    rel="noreferrer"
                  >
                    The Blue Alliance
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="https://frc-events.firstinspires.org/team/9068"
                    target="_blank"
                    rel="noreferrer"
                  >
                    FRC Events
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="https://www.firstinspires.org/robotics/frc"
                    target="_blank"
                    rel="noreferrer"
                  >
                    About FIRST
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p className="footer-copy">FRC Team 9068 Resonance</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
