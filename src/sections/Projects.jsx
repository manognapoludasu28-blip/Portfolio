import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'
import ProjectCard from '../components/ProjectCard'
import InView from '../ui/InView'
import { projects, sectionCopy } from '../data/siteData'

const Projects = () => (
  <Section id="projects" tone="muted" size="viewport">
    <div className="section-stack">
      <SectionHeader
        eyebrow={sectionCopy.projects.eyebrow}
        title={sectionCopy.projects.title}
        description={sectionCopy.projects.description}
      />

      <InView
        stagger={0.05}
        className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-5"
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </InView>
    </div>
  </Section>
)

export default Projects
