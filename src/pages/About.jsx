import PageHero from "../components/PageHero";
import AboutHero from "../pagesections/about/AboutHero";
import AboutTestimonial from "../pagesections/about/AboutTestimonial";
import AboutVisualStories from "../pagesections/about/AboutVisualStories";
import OurTeam from "../pagesections/about/OurTeam";

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutVisualStories />
      <OurTeam />
      <AboutTestimonial />
    </>
  );
}
