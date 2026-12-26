import { KeyRound } from "lucide-react";
import { services, href, email, links } from "../routes";
import { Sketch, Marker, Go } from "../components/core";
export function Portal() {
  return (
    <section className="frame block duo">
      <div>
        <Marker>Customer portal</Marker>
        <h1>
          Project <em>access.</em>
        </h1>
        <p>
          Use the private link in your project correspondence. If you need
          another link, request one from your work email.
        </p>
        <details>
          <summary>What should I include?</summary>
          <p>
            Your organisation, project reference and the name of your CWD
            contact. Never include your password.
          </p>
        </details>
        <details>
          <summary>My access link has expired</summary>
          <p>
            Ask the project team for a replacement link at{" "}
            <a href={"mailto:" + email}>{email}</a>.
          </p>
        </details>
        <Go
          to={
            links.customer ||
            "mailto:" +
              email +
              "?subject=Project%20access&body=Organisation%3A%20%0AProject%20reference%3A%20%0ACWD%20contact%3A%20"
          }
        >
          {links.customer ? "Sign in" : "Request access"}
        </Go>
      </div>
      <div className="portal">
        <Sketch id="supply" />
        <div className="line">
          <KeyRound />
          Customer services · Bengaluru
        </div>
      </div>
    </section>
  );
}
