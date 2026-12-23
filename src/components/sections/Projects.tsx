import { projects } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGallery } from "./ProjectGallery";

export function Projects() {
  return (
    <Section id="projekte" tone="sand" labelledBy="projekte-title">
      <SectionHeading
        id="projekte-title"
        eyebrow="Projektbeispiele"
        title="So könnten unsere Arbeiten aussehen"
        intro="Eine Demo-Galerie mit lizenzfreien Platzhalterfotos – keine echten Kundenprojekte. Sie zeigt, wie Projekte später präsentiert werden können."
      />
      <ProjectGallery projects={projects} />
    </Section>
  );
}
