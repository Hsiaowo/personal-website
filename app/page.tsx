import { Fragment } from 'react';
import { Plus } from 'lucide-react';
import { ProjectStory } from '@/components/project-story';
import { SignalArt } from '@/components/signal-art';
import { experience, profile, projects, skills } from '@/lib/portfolio';

export const dynamic = 'force-static';

const [fpga, neuralNetwork, monitor, ...earlierProjects] = projects;
const featured = [fpga, neuralNetwork, monitor];
function ProjectPlate({ projectId }: { projectId: string }) {
  if (projectId === fpga.id) {
    return (
      <figure className="project-plate plate-logic">
        <div className="chip-drawing" aria-hidden="true">
          <div className="chip-bus">
            {Array.from({ length: 9 }, (_, index) => <i key={index} />)}
          </div>
          <div className="chip-die">
            <i /><i /><i />
          </div>
          <div className="chip-bus">
            {Array.from({ length: 9 }, (_, index) => <i key={index} />)}
          </div>
        </div>
        <figcaption className="sr-only">Conceptual diagram of the FPGA motion controller’s three state machines and parallel signal traces.</figcaption>
      </figure>
    );
  }

  if (projectId === neuralNetwork.id) {
    return (
      <figure className="project-plate plate-neural">
        <div className="neural-diagram" aria-hidden="true">
          {[3, 5, 5, 2].map((count, index) => (
            <div className="node-layer" key={index}>
              {Array.from({ length: count }, (_, node) => <i key={node} />)}
            </div>
          ))}
        </div>
        <figcaption className="sr-only">Conceptual illustration of nodes grouped into the layers of a feedforward neural network.</figcaption>
      </figure>
    );
  }

  return (
    <figure className="project-plate plate-sensing">
      <div className="sensor-diagram" aria-hidden="true">
        <div className="sample-strip">
          {[21, 24, 27, 23, 30, 38, 92, 58, 28, 26, 29, 20, 23, 22, 32, 70, 96, 49, 30, 25, 27, 20, 22, 26, 33, 26, 21, 25].map((sample, index) => (
            <i key={index} style={{ blockSize: sample + '%' }} />
          ))}
        </div>
      </div>
      <figcaption className="sr-only">Illustrative waveform for the wearable sensing project.</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#project-details-title">Skip the animation and read project details</a>
      <main id="main">
        <ProjectStory>
          <div className="story-scene scene-opening" data-scene aria-hidden="true">
            <div className="scene-frame"><SignalArt /></div>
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
            <Fragment key={project.id}>
              <div className="story-scene scene-project scene-title" id={project.id} data-scene>
                <div className="scene-frame"><h3 tabIndex={-1}>{project.title}</h3></div>
              </div>
              <div className={'story-scene scene-art scene-' + project.id} id={project.id + '-art'} data-scene>
                <div className="scene-frame"><ProjectPlate projectId={project.id} /></div>
              </div>
            </Fragment>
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

        <section aria-labelledby="project-details-title">
          <div className="featured-notes" id="project-details">
            <details className="build-notes">
              <summary id="project-details-title">Read selected project details <Plus size={18} aria-hidden="true" /></summary>
              <div className="featured-notes-list">
                {featured.map(project => (
                  <article key={project.id}>
                    <h3>{project.title}</h3>
                    <p className="project-context">{project.category} · {project.dates}</p>
                    <p>{project.summary}</p>
                    <p>{project.contribution}</p>
                    <p>{project.detail}</p>
                    <p className="project-context">{project.tags.join(' · ')}</p>
                  </article>
                ))}
              </div>
            </details>
          </div>

          <div className="more-work section-wrap">
            <h3>Earlier projects</h3>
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
          </div>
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

      <footer className="site-footer"><span>© 2026 {profile.name}</span><a href="#main">Back to top</a></footer>
    </>
  );
}
