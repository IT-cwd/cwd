import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { Why } from "../components/Why";
import { Clients } from "../components/Clients";
import { Solutions } from "../components/Solutions";
import { Gallery } from "../components/Gallery";
export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Solutions home />
      <Why />
      <Gallery />
      <Clients />
    </>
  );
}
