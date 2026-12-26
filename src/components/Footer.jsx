import { SocialIcon } from "./SocialIcon";
import { links, nav, socialLinks, url } from "../config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <a href="/" aria-label="Clear Water Dynamics home">
            <img
              src="/img/logo_white.png"
              alt="Clear Water Dynamics"
              width="196"
              height="90"
            />
          </a>
          <p>
            Water, environment and infrastructure planning. Bengaluru, India.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {["about", "solutions", "projects", "careers", "blog", "contact"].map(
            (key) => (
              <a key={key} href={url(key)}>
                {nav[key]}
              </a>
            ),
          )}
        </nav>
        <div className="footer-social">
          <div>
            {Object.entries(socialLinks).map(([name, href]) => (
              <a
                key={name}
                aria-label={name}
                title={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-row">
          <span>© {new Date().getFullYear()} Clear Water Dynamics</span>
          <a href="/projects/">Portfolio</a>
          <a href="/brochure.html">Brochure</a>
          <a href={links.customer || "/customer-portal/"}>Customer Portal</a>
          <span>Engineering Every Drop.</span>
        </div>
      </div>
    </footer>
  );
}
