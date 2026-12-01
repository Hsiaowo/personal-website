import { Plus } from 'lucide-react';
import { ProjectStory } from '@/components/project-story';
import { PlanetArt } from '@/components/planet-art';
import { experience, profile, projects, skills } from '@/lib/portfolio';

export const dynamic = 'force-static';

const [fpga, neuralNetwork, monitor, ...earlierProjects] = projects;
const featured = [fpga, neuralNetwork, monitor];
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#earlier-projects-title">Skip to earlier projects</a>
      <main id="main">
        <ProjectStory>
          <div className="story-scene scene-opening" data-scene aria-hidden="true">
            <div className="scene-frame"><PlanetArt /></div>
          </div>
          <div className="story-scene scene-hero scene-title" id="intro" data-scene>
            <div className="scene-frame">
              <h1 tabIndex={-1}>Logic in <span>motion.</span></h1>
              <p className="sr-only">I’m Howard Ding, an Electrical Engineering student at Waterloo. My projects span FPGA design, embedded firmware, and machine learning.</p>
            </div>
          </div>
          <div className="story-scene scene-selection scene-title" id="work" data-scene>
            <div className="scene-frame"><h2 tabIndex={-1}>Selected projects</h2></div>
          </div>
          {featured.map(project => (
            <article className="story-scene scene-project scene-title" id={project.id} key={project.id} data-scene>
              <div className="scene-frame">
                <div className="project-spread">
                  <h3 tabIndex={-1}>{project.title}</h3>
                  <div className="project-copy">
                    <p className="project-lead">{project.summary}</p>
                    <p>{project.contribution}</p>
                    <p>{project.detail}</p>
                    <ul className="project-stack" aria-label="Project technologies">
                      {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </ProjectStory>

        <header className="site-header">
          <a className="wordmark" href="#main">{profile.name}<span className="name-period">.</span></a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#work">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
            <a href="#contact" className="nav-contact">Contact</a>
          </nav>
        </header>

        <section className="more-work section-wrap" aria-labelledby="earlier-projects-title">
            <h3 id="earlier-projects-title" tabIndex={-1}>Earlier projects</h3>
            {earlierProjects.map(project => (
              <article className="project-row" key={project.id} id={project.id}>
                <div>
                  <h4>{project.title}</h4>
                  <p className="project-context">{project.category} · {project.dates}</p>
                </div>
                <div>
                  <p>{project.summary}</p>
                  <details className="build-notes">
                    <summary>
                      <span>Read build details<span className="sr-only"> for {project.title}</span></span>
                      <Plus size={18} aria-hidden="true" />
                    </summary>
                    <div><p>{project.contribution}</p><p>{project.detail}</p></div>
                  </details>
                </div>
              </article>
            ))}
            <a className="text-link" href={profile.github}>View my GitHub profile</a>
        </section>

        <section className="experience section-wrap" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <div className="experience-list">
            {experience.map(item => (
              <article className="experience-row" key={item.organization}>
                <div className="experience-time"><p>{item.dates}</p><span>{item.location}</span></div>
                <div>
                  <h3>{item.organization}</h3>
                  <p className="role">{item.role}</p>
                  <div className="experience-copy">{item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
                  <p className="experience-tools">{item.tags.join(' · ')}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section-wrap" id="about" aria-labelledby="about-title">
          <h2 id="about-title">Education and skills</h2>
          <div className="education">
            <div>
              <h3>{profile.university}</h3>
              <p>{profile.degree}</p>
              <p>{profile.educationDates}</p>
              <p>Coursework · {profile.coursework.join(', ')}</p>
            </div>
            <div className="education-proof">
              <p>{profile.termAverage}<span>Most recent term average · {profile.academicStanding}</span></p>
              <p className="scholarship">{profile.scholarship}</p>
            </div>
          </div>
          <div className="skills-grid">
            {skills.map(group => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-top">
            <h2 id="contact-title">Get in touch</h2>
            <div>
              <a className="email-link" href={'mailto:' + profile.email}>{profile.email}</a>
              <div className="contact-links">
                <a href={profile.github}>GitHub</a>
                <a href={profile.linkedin}>LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 {profile.name}</span>
        <a href="https://science.nasa.gov/resource/jupiter-3d-model/">Jupiter model by NASA VTAD</a>
        <a href="#main">Back to top</a>
      </footer>
    </>
  );
}
