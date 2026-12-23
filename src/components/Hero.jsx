import { ArrowRight, FileDown } from 'lucide-react'
import { profile, stats } from '../data/portfolio.js'

export default function Hero() {
  return (
    <>
      <header className="hero">
        <div className="hero-glow" />
        <div className="container hero-inner">
          <div>
            <div className="hero-badge">
              <span className="dot" />
              {profile.availability}
            </div>
            <h1>
              {profile.name.split(' ').slice(0, 1)}{' '}
              <span className="accent">
                {profile.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="hero-role">
              {profile.role} — {profile.tagline}
            </p>
            <p className="hero-bio">{profile.bio}</p>
            <div className="hero-actions">
              <a href="#projets" className="btn btn-primary">
                Voir mes projets <ArrowRight size={18} />
              </a>
              <a
                href={profile.cv}
                className="btn btn-outline"
                download="CV_Mamadou_Lamarana_Diallo.pdf"
              >
                <FileDown size={18} /> Télécharger le CV
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <img
              src="./photo.jpg"
              alt={`Portrait de ${profile.name}`}
            />
            <div className="hero-photo-tag">
              <span className="dot" />
              {profile.role}
            </div>
          </div>
        </div>
      </header>
      <div className="stats">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
