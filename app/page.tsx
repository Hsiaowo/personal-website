import { ArrowDown, ArrowUpRight, Cpu, Radio, Activity, Mail } from 'lucide-react';
import { profile, projects, experience, skills } from '@/lib/portfolio';

export const dynamic = 'force-static';

function SystemDiagram() {
  return (
    <div className="system-panel" role="img" aria-label="Smartwatch system: motion, temperature and optical sensors connect over I2C to an STM32F411 running FreeRTOS, with an LVGL display and BLE updates">
      <div className="panel-heading"><span>SYSTEM STUDY / 001</span><span className="signal-dot" /></div>
      <div className="diagram-heading">A small device.<br />A complete system.</div>
      <div className="system-flow">
        <div className="system-node"><Activity aria-hidden="true" /><div><small>INPUT</small><strong>Motion · Temperature · Optical</strong></div></div>
        <div className="flow-line"><span>I2C</span></div>
        <div className="system-node processor"><Cpu aria-hidden="true" /><div><small>PROCESS</small><strong>STM32F411</strong><span>FreeRTOS / sensor acquisition</span></div><span className="chip-corner">01</span></div>
        <div className="flow-line"><span>FIRMWARE</span></div>
        <div className="system-outputs"><div><small>INTERFACE</small><strong>LVGL display</strong></div><div><small>CONNECTIVITY</small><strong>BLE updates <Radio size={16} aria-hidden="true" /></strong></div></div>
      </div>
      <div className="panel-footer"><span>SMART WATCH SYSTEM</span><span>2026</span></div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#" className="wordmark" aria-label="Howard Ding home">hd<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></a></nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="tiny-cross">+</span> HOWARD DING / ELECTRICAL ENGINEERING</p>
            <h1 id="hero-title">From circuit<br />to <span>system.</span></h1>
            <p className="intro">I build the hardware and firmware that bring devices to life. Electrical Engineering at the University of Waterloo, with a focus on embedded systems, PCB design, and robotics.</p>
            <div className="hero-actions"><a className="primary-link" href="#work">Explore my work <ArrowDown size={18} aria-hidden="true" /></a><a className="quiet-link" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a></div>
            <div className="hero-footnote"><span>HARDWARE</span><span>FIRMWARE</span><span>SYSTEMS</span></div>
          </div>
          <SystemDiagram />
        </section>

        <section className="work section-wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading heading-row"><div><p className="eyebrow">01 / SELECTED WORK</p><h2 id="work-title">Built. Tested. Understood.</h2></div><span className="section-aside">A selection of hands-on projects</span></div>
          {projects.map(project => (
            <article className="project" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div><p className="project-category">{project.category} / {project.dates}</p><h3>{project.title}</h3><p className="project-summary">{project.summary}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <div className="project-details"><h4>My contribution</h4><p>{project.contribution}</p><p className="project-detail-note">{project.detail}</p><div className="project-note"><span aria-hidden="true">↳</span> {project.note}</div></div>
            </article>
          ))}
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Find my code on GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>
        </section>

        <section className="experience section-wrap" id="experience" aria-labelledby="experience-title">
          <div className="section-heading"><p className="eyebrow">02 / EXPERIENCE</p><h2 id="experience-title">Engineering, with a team.</h2></div>
          {experience.map(item => (
            <article className="experience-row" key={item.organization}>
              <div className="experience-date"><span className="timeline-dot" aria-hidden="true" />{item.dates}<span className="location">{item.location}</span></div>
              <div><h3>{item.organization}</h3><p className="role">{item.role}</p><div className="experience-copy">{item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            </article>
          ))}
        </section>

        <section className="about section-wrap" id="about" aria-labelledby="about-title">
          <div className="about-intro">
            <div className="section-heading"><p className="eyebrow">03 / ABOUT ME</p><h2 id="about-title">Across the hardware–<br />software boundary.</h2></div>
            <div className="about-copy"><p>I’m Howard, an Electrical Engineering student at the University of Waterloo. My work spans embedded firmware, sensor integration, PCB design, and hardware testing.</p><p>From a wearable’s sensor driver to a flight controller’s telemetry link, I work through how the parts connect—and test what happens when they do.</p><p className="language-note">Fluent in English and Chinese.</p></div>
          </div>
          <div className="education"><div className="education-label">EDUCATION</div><div><h3>{profile.university}</h3><p>{profile.degree}</p></div><div className="education-meta"><span>{profile.educationDates}</span><span>GPA {profile.gpa}</span></div></div>
          <div className="skills-grid">{skills.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
        </section>

        <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
          <div><p className="eyebrow">04 / GET IN TOUCH</p><h2 id="contact-title">Have something<br />in mind?</h2><p className="contact-intro">For engineering opportunities, project collaborations,<br className="desktop-break" /> or a conversation about what you’re building.</p></div>
          <div className="contact-links"><a className="contact-email" href={'mailto:' + profile.email}><Mail size={22} aria-hidden="true" />{profile.email}<ArrowUpRight size={25} aria-hidden="true" /></a><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a></div></div>
        </section>
      </main>
      <footer className="site-footer"><a href="#" className="footer-name" aria-label="Back to top">Howard Ding <ArrowUpRight size={15} aria-hidden="true" /></a><span>© 2026 Howard Ding</span><span>ENGINEER. BUILD. ITERATE.</span></footer>
    </>
  );
}
