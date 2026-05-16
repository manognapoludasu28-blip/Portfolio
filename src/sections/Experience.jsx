import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'
import TimelineItem from '../components/TimelineItem'
import InView from '../ui/InView'
import { experience, sectionCopy } from '../data/siteData'

const Experience = () => (
  <Section id="experience" size="viewport">
    <div className="section-stack">
      <SectionHeader
        eyebrow={sectionCopy.experience.eyebrow}
        title={sectionCopy.experience.title}
        description={sectionCopy.experience.description}
      />

      <InView stagger={0.06} className="relative min-h-0 flex-1 py-2">
        <div className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-transparent via-cyan/35 to-transparent md:left-1/2" />
        <div className="absolute left-5 top-10 h-32 w-px bg-cyan/70 blur-sm md:left-1/2" />
        <ol className="relative space-y-4 md:space-y-0">
          {experience.map((item, index) => (
            <TimelineItem
              key={`${item.role}-${item.company}`}
              item={item}
              index={index}
            />
          ))}
        </ol>
      </InView>
    </div>
  </Section>
)

export default Experience
