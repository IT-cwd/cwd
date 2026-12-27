import { useEffect, useState } from "react";
import { address, email, phone, socialLinks } from "../config/site";
import { href, primary, site } from "../routes";
import Facebook from "../../public/img/social/facebook.svg";
import Instagram from "../../public/img/social/instagram.svg";
import LinkedIn from "../../public/img/social/linkedin.svg";
import Twitter from "../../public/img/social/twitter.svg";

const icons = { LinkedIn, Instagram, Facebook, Twitter };
const quickLinks = [
  ...Object.keys(primary),
  "contact",
  "portal",
  "networks",
  "brochure",
  "presentation",
  "directory",
];

export function Footer() {
  // Start with the pre-rendered year so even cached pages hydrate cleanly.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setYear(now.getFullYear());
      const midnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
      );
      timer = setTimeout(refresh, midnight - now);
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  return (
    <footer>
      <div className="frame">
        <div className="footer-columns">
          <section aria-labelledby="quick-links">
            <h2 id="quick-links">Quick links</h2>
            <div className="quick-links">
              {quickLinks.map((key) => (
                <a key={key} href={href(key)}>
                  {site[key]}
                </a>
              ))}
            </div>
          </section>
          <section>
            <h2>Bengaluru office</h2>
            <address>
              <div>{address}, India</div>
              <a href={"mailto:" + email}>{email}</a>
              <a href={"tel:" + phone.replaceAll(" ", "")}>{phone}</a>
            </address>
          </section>
          <section className="follow">
            <h2>Follow us</h2>
            <div>
              {Object.entries(icons).map(([name, icon]) => (
                <a
                  key={name}
                  href={socialLinks[name]}
                  title={name}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={icon} alt="" width="20" height="20" />
                </a>
              ))}
            </div>
          </section>
        </div>
        <div className="copyright">{`© ${year} Clear Water Dynamics Private Limited`}</div>
      </div>
    </footer>
  );
}
