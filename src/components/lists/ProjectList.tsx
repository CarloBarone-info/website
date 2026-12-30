import { engineeringWork, selectedWork } from "../../data/projects";
import { ProjectCollection } from "../ProjectCollection";
import { PageHeader } from "../PageHeader";
import { creativePortfolioUrl } from "../../data/externalPortfolios";

export function ProjectList() {
  return (
    <div className="projects">
      <PageHeader
        eyebrow="Portfolio"
        title="Projects & practice"
        intro="Professional product development, research-led interaction design and engineering."
      />
      <ProjectCollection
        title="Selected design work"
        description="Case studies about real product constraints, inclusive interactions and experimentally evaluated design alternatives."
        items={selectedWork}
      />
      <ProjectCollection
        title="Engineering"
        description="Code, technical experiments and the implementation behind working experiences."
        items={engineeringWork}
        variant="engineering"
      />
      <p className="otherPortfolioLink">
        Looking for my music work?{" "}
        <a href={creativePortfolioUrl}>Visit my separate creative portfolio.</a>
      </p>
    </div>
  );
}
