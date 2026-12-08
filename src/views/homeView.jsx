import { AboutView } from "./aboutView.jsx";
import { ProjectsView } from "./projectsView.jsx";

export function HomeView({ name, bio, photo, projects, news }) {
  return (
    <>
      <section id="about" className="site-section">
        <AboutView name={name} bio={bio} photo={photo} />
      </section>
      <section id="projects" className="site-section">
        <ProjectsView projects={projects} news={news} />
      </section>
    </>
  );
}
