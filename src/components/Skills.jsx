import { BarChart3, Code2, Database, Server, LayoutDashboard, Globe } from 'lucide-react'
import { skills } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'

const categoryIcons = {
  'Data & BI': BarChart3,
  'Développement': Code2,
}

const groupIcons = {
  'BI & Reporting': LayoutDashboard,
  'Modélisation & Analyse': Database,
  'Back-end': Server,
  'Front-end & DevOps': Globe,
}

export default function Skills() {
  return (
    <section id="competences" style={{ background: 'var(--bg-soft)' }}>
      <div className="container">
        <Reveal>
          <p className="section-label">Compétences</p>
          <h2 className="section-title">Stack technique</h2>
        </Reveal>
        <div className="skills-columns">
          {skills.map((cat, ci) => {
            const CatIcon = categoryIcons[cat.category] || BarChart3
            return (
              <div className="skills-col" key={cat.category}>
                <Reveal className="skills-col-header" delay={ci * 100}>
                  <span className="skills-col-icon">
                    <CatIcon size={18} />
                  </span>
                  {cat.category}
                </Reveal>
                <div className="skills-col-cards">
                  {cat.groups.map((group, gi) => {
                    const Icon = groupIcons[group.group] || Database
                    return (
                      <Reveal
                        key={group.group}
                        className="skill-card"
                        delay={ci * 100 + gi * 80}
                      >
                        <h3>
                          <Icon size={20} /> {group.group}
                        </h3>
                        <ul className="skill-list">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
