import { email } from "../config/site";
import { Button } from "../components/Button";

export function CustomerPortal() {
  return (
    <div className="wrap block">
      <h2>Customer portal</h2>
      <p>
        Contact CWD for your customer login link. Include your name and project
        reference.
      </p>
      <Button to={"mailto:" + email + "?subject=Customer%20portal%20access"}>
        Request access
      </Button>
    </div>
  );
}
