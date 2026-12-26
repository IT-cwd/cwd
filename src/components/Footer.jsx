import { SocialIcon } from "./SocialIcon";
import { links, nav, socialLinks, url } from "../config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-columns">
        <div>
          <h3>Quick Links</h3>
          {["about", "solutions", "careers", "contact"].map((key) => (
            <a key={key} href={url(key)}>
              {nav[key]}
            </a>
          ))}
        </div>
        <div>
          <h3>Resources</h3>
          <a href="/projects/">Portfolio</a>
          <a href="/brochure.html">Brochure</a>
          <a href="/blog/">Blog</a>
          <a href={links.customer || "/customer-portal/"}>Customer Portal</a>
        </div>
        <div className="footer-social">
          <h3>Follow Us</h3>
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
      <div className="footer-copyright">
        © {new Date().getFullYear()} Clear Water Dynamics
      </div>
    </footer>
  );
}
