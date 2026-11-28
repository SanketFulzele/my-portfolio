import React from 'react'
import { ExternalLink } from 'lucide-react'
import personalProjects from './personalProjectsData'
import './personalprojects.css'

const getHost = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

const PersonalProjects = () => {
  return (
    <section id="personal-projects" className="personal-projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Personal Projects</h2>
          <div className="title-underline"></div>
          <p className="pp-subtitle">Websites I've designed, built and deployed on my own</p>
        </div>

        <div className="pp-grid">
          {personalProjects.map((site, index) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pp-card"
              style={{ animationDelay: `${index * 0.08}s` }}
              aria-label={`Open ${site.name} (opens in a new tab)`}
            >
              <div className="pp-card-top">
                <span
                  className={`pp-icon ${site.logo ? 'pp-icon-img' : ''}`}
                  style={!site.logo && site.badge ? { background: `linear-gradient(135deg, ${site.badge.from}, ${site.badge.to})` } : undefined}
                >
                  {site.logo ? (
                    <img src={site.logo} alt={`${site.name} logo`} />
                  ) : (
                    <span className="pp-badge-text">{site.badge ? site.badge.text : site.name.charAt(0)}</span>
                  )}
                </span>
                {site.tag && <span className="pp-tag">{site.tag}</span>}
              </div>
              <h3 className="pp-name">{site.name}</h3>
              <p className="pp-description">{site.description}</p>
              <div className="pp-footer">
                <span className="pp-host">{getHost(site.url)}</span>
                <span className="pp-visit">
                  Visit <ExternalLink size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PersonalProjects
