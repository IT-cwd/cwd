import { href, email, phone, address } from "../routes";
import { Sketch, Marker, Go } from "../components/core";
import { Draft } from "../components/forms";
export function Contact() {
  return (
    <section className="frame block duo contact">
      <div>
        <Marker>Contact / Bengaluru</Marker>
        <h1>
          Let’s talk <em>water.</em>
        </h1>
        <Sketch id="office" />
        <address>
          {address}
          <br />
          <a href={"tel:" + phone.replaceAll(" ", "")}>{phone}</a>
          <br />
          <a href={"mailto:" + email}>{email}</a>
        </address>
        <Go plain to="portal">
          Existing customer?
        </Go>
      </div>
      <Draft />
    </section>
  );
}
