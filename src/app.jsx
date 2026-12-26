import { CustomerPortal } from "./pages/CustomerPortal";
import { Careers } from "./pages/Careers";
import { Blog } from "./pages/Blog";
import { SolutionPages } from "./pages/SolutionPages";
import { ProjectPages } from "./pages/ProjectPages";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

import { Button } from "./components/Button";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

const pageComponents = {
  "": Home,
  about: About,
  solutions: SolutionPages,
  projects: ProjectPages,
  blog: Blog,
  careers: Careers,
  contact: Contact,
  "customer-portal": CustomerPortal,
};
export function App({ path }) {
  const [page, id] = path.split("/");
  const Page = pageComponents[page];
  return (
    <>
      <Header page={page} />
      <main>
        <Page id={id} />
      </main>
      {page !== "contact" && (
        <div className="cta">
          <div className="wrap row" data-reveal>
            <h2>Discuss your water challenge</h2>
            <Button to="/contact/">Contact Us</Button>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
