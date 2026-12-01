import { Plus } from 'lucide-react';
import { ProjectStory } from '@/components/project-story';
import { SignalArt } from '@/components/signal-art';
import { experience, profile, projects, skills } from '@/lib/portfolio';

export const dynamic = 'force-static';

const [fpga, neuralNetwork, monitor, ...earlierProjects] = projects;
const featured = [fpga, neuralNetwork, monitor];
const chapters = [
  { id: fpga.id, label: 'FPGA controller' },
  { id: neuralNetwork.id, label: 'Neural networks' },
  { id: monitor.id, label: 'Delirium Monitor' },
];

function ProjectPlate({ projectId }: { projectId: string }) {
  if (projectId === fpga.id) {
    return (
      <figure className="project-plate plate-logic">
        <div className="logic-diagram" aria-hidden="true">
          <span className="plate-source">Position commands</span>
          <div className="logic-core"><span>Verilog RTL</span><strong>50 MHz</strong><span>3 state machines</span></div>
          <div className="logic-outputs"><span>Axis X</span><span>Axis Y</span></div>
        </div>
        <figcaption>Illustrated signal flow · verified in ModelSim</figcaption>
      </figure>
    );
  }

  if (projectId === neuralNetwork.id) {
    return (
      <figure className="project-plate plate-neural">
        <div className="neural-diagram" aria-hidden="true">
          {[3, 5, 5, 2].map((count, index) => (
            <div className="node-layer" key={index}>
              {Array.from({ length: count }, (_, node) => <span key={node} />)}
            </div>
          ))}
        </div>
        <figcaption>Illustration of a feedforward network</figcaption>
      </figure>
    );
  }

  return (
    <figure className="project-plate plate-sensing">
      <div className="sensor-diagram" aria-hidden="true">
        <div><strong>50 <span>ms</span></strong><span>Sensor sampling</span></div>
        <div className="sample-strip"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
        <div><strong>1 <span>s</span></strong><span>Cloud uploads</span></div>
      </div>
      <figcaption>Data collection intervals</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#main">{profile.name}<span className="name-period">.</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Logic in<br /><span>motion.</span></h1>
            <p>I’m Howard Ding, an Electrical Engineering student at Waterloo. My projects span FPGA design, embedded firmware, and machine learning.</p>
            <a className="hero-link" href="#work">Explore my projects</a>
          </div>
          <SignalArt />
        </section>

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="work-intro section-wrap">
            <h2 id="work-title">Selected projects</h2>
            <p>Two-axis motion control in Verilog, supervised classification, and wearable sensing on an ESP32.</p>
          </div>
          <ProjectStory chapters={chapters}>
            {featured.map(project => (
              <article
                className={'story-panel story-' + project.id}
                data-story-panel
                id={project.id}
                key={project.id}
                tabIndex={-1}
                aria-labelledby={project.id + '-title'}
              >
                <div className="story-copy">
                  <p className="project-context">{project.category} <span aria-hidden="true">·</span> {project.dates}</p>
                  <h3 id={project.id + '-title'}>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <div className="project-detail">
                    <p>{project.contribution}</p>
                    <p>{project.detail}</p>
                  </div>
                  <ul className="tech-list" aria-label="Project technologies">
                    {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <ProjectPlate projectId={project.id} />
              </article>
            ))}
          </ProjectStory>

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
