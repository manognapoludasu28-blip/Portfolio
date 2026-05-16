import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'
import SkillsMatrix from '../components/SkillsMatrix'
import { skills, sectionCopy } from '../data/siteData'

const Skills = () => (
  <Section id="skills" size="viewport">
    <div className="flex min-h-0 w-full flex-1 flex-col justify-center gap-5 sm:gap-6">
      <SectionHeader
        eyebrow={sectionCopy.skills.eyebrow}
        title={sectionCopy.skills.title}
        description={sectionCopy.skills.description}
        className="shrink-0"
      />
      <SkillsMatrix groups={skills} />
    </div>
  </Section>
)

export default Skills
