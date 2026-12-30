import { CaseStudy } from "./components/CaseStudy";
import { Header } from "./components/Header";
import { ChatWidget } from "./components/ChatWidget";
import { Home } from "./components/Home";
import { projects } from "./data";
export default function App() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, "");
  const studyProject = projects.find((project) => project.caseStudy?.slug === slug);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" className="wrap">
        {studyProject ? (
          <div className="container case-page">
            <CaseStudy project={studyProject} />
          </div>
        ) : (
          <Home />
        )}
      </main>
      <ChatWidget />

    </>
  );
}
