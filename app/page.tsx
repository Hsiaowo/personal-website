import { ArrowDown, ArrowUpRight, ArrowUp, Plus } from 'lucide-react';
import { SignalArt } from '@/components/signal-art';
import { profile, projects, experience, skills } from '@/lib/portfolio';

export const dynamic = 'force-static';

function WatchDiagram() {
  // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- SVG needs an accessible image role.
  return <svg viewBox="0 0 600 480" role="img" aria-labelledby="watch-diagram-title" className="system-drawing">
    <title id="watch-diagram-title">Smartwatch architecture: motion, temperature and optical sensors connect over I2C to STM32F411 and FreeRTOS, with LVGL display and BLE updates.</title>
    <g fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M110 120H220V240H260M110 240H260M110 360H220V240M390 240H455V155H500M455 240V325H500" />
      {[120,240,360].map(y => <circle key={y} cx="110" cy={y} r="32" />)}
      <rect x="260" y="188" width="130" height="104" rx="8" />
      {[0,1,2,3,4,5].map(i => <path key={i} d={`M${277+i*19} 176v12 M${277+i*19} 292v12`} />)}
      <rect x="480" y="123" width="72" height="64" rx="7" />
      <circle cx="516" cy="325" r="34" />
      <path d="M97 120h26m-13-13v26M99 246l5-15 7 18 9-24M102 358a9 9 0 1 0 16 0M110 340v20M501 146h30m-30 10h20M511 308l12 10-12 10 12 10-12 9v-39l-9 8m9 22-9-8" />
    </g>
    <g fill="currentColor" fontFamily="Hanken, sans-serif" textAnchor="middle">
      <text x="110" y="173" fontSize="14">Motion</text><text x="110" y="293" fontSize="14">Temperature</text><text x="110" y="413" fontSize="14">Optical</text>
      <text x="325" y="235" fontSize="18" fontWeight="600">STM32F411</text><text x="325" y="258" fontSize="14">FreeRTOS</text>
      <text x="516" y="214" fontSize="14">LVGL display</text><text x="516" y="383" fontSize="14">BLE / OTA</text><text x="191" y="223" fontSize="13">I²C</text>
    </g>
  </svg>;
}

function BoardDiagram() {
  // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- SVG needs an accessible image role.
  return <svg viewBox="0 0 600 420" role="img" aria-labelledby="board-diagram-title" className="board-drawing">
    <title id="board-diagram-title">Conceptual PCB routing study, illustrating component placement, traces, test points, and design-rule checks. Not the project board layout.</title>
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="60" y="40" width="480" height="330" rx="18" />
      {[[80,60],[520,60],[80,350],[520,350]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />)}
      <rect x="244" y="160" width="110" height="95" rx="4" />
      {Array.from({length:8},(_,i) => <path key={i} d={`M${254+i*13} 149v11 M${254+i*13} 255v11`} />)}
      <path d="M254 149V105H120V75M267 149V93H165V75M280 149V81H210V75M306 149V100H423V125M332 149V114H390V125M254 266v45H152v-62M280 266v63H110v-80M306 266v44h121v-45M332 266v62h137v-63M354 181h102v-31M354 208h134v-58M244 190h-67v-50M244 218h-92v-78" />
      {[120,165,210].map(x => <rect key={x} x={x-10} y="55" width="20" height="20" rx="3" />)}
      {[110,152].map(x => <circle key={x} cx={x} cy="240" r="9" />)}
      {[390,423,456,489].map(x => <rect key={x} x={x-6} y="126" width="12" height="24" rx="2" />)}
      {[427,469].map(x => <rect key={x} x={x-8} y="238" width="16" height="27" rx="3" />)}
      <path d="M275 190h48v37h-48zM281 234h35" />
    </g>
  </svg>;
}

function BuildNotes({ project }: {project: typeof projects[number]}) {
  return <details className="build-notes"><summary>Inside the build <Plus size={18} aria-hidden="true" /></summary><div><p>{project.contribution}</p><p>{project.detail}</p></div></details>;
}

export default function Home() {
  const watch = projects.find(project => project.id === 'smart-watch')!;
  const board = projects.find(project => project.id === 'pcb-validation')!;
  const otherProjects = ['delirium-monitor','job-automation'].map(id => projects.find(project => project.id === id)!);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><a className="wordmark" href="#main">Howard Ding<span className="name-period">.</span></a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact" className="nav-contact">Say hello <ArrowUpRight size={16} aria-hidden="true" /></a></nav></header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><h1 id="hero-title">A little code.<br />A physical<br /><span>world.</span></h1><p>I’m Howard, an Electrical Engineering student at Waterloo. I build firmware, connect sensors, and work through what happens where software meets hardware.</p><a className="text-link" href="#work">Explore my work <ArrowDown size={18} aria-hidden="true" /></a></div>
        <SignalArt />
        <div className="hero-foot"><span>Embedded systems & a curious mind.</span><span>{profile.availability}</span></div>
      </section>
      <a className="featured-jump" href="#smart-watch"><span>Inside the Smart Watch System</span><span>STM32 · FreeRTOS · I²C <ArrowDown size={20} aria-hidden="true" /></span></a>

      <section id="work" className="work section-wrap" aria-labelledby="work-title">
        <div className="section-opening"><h2 id="work-title">Built to make<br /><span>something happen.</span></h2><p>Sensor drivers, circuit layouts, and connected devices. A selection of things I’ve built—and tested along the way.</p></div>
        <article className="case-study watch-study" id="smart-watch">
          <figure className="project-figure watch-figure"><WatchDiagram /><figcaption>Smart Watch System / architecture study</figcaption></figure>
          <div className="case-copy"><h3>{watch.title}</h3><p className="project-context">Embedded firmware · January–April 2026</p><p className="project-summary">{watch.summary}</p><ul className="tech-list" aria-label="Smartwatch technologies">{watch.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><BuildNotes project={watch} /></div>
        </article>
        <article className="case-study pcb-study" id="pcb-validation">
          <div className="case-copy"><h3>A board.<br />Every connection<br /><span>considered.</span></h3><p className="project-context">PCB design & hardware validation · May 2026</p><p className="project-summary">{board.summary}</p><ul className="tech-list" aria-label="PCB technologies">{board.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><BuildNotes project={board} /></div>
          <figure className="project-figure pcb-figure"><BoardDiagram /><figcaption>Conceptual routing study / not the project layout</figcaption></figure>
        </article>
        <div className="more-work"><h3>More explorations</h3>{otherProjects.map(project => <article className="project-row" key={project.id} id={project.id}><div><h4>{project.title}</h4><p className="project-context">{project.category.toLowerCase()} · {project.dates}</p></div><div><p>{project.summary}</p><BuildNotes project={project} /></div></article>)}<a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Code & experiments on GitHub <ArrowUpRight size={18} aria-hidden="true" /></a></div>
      </section>

      <section className="experience section-wrap" id="experience" aria-labelledby="experience-title"><div className="section-opening"><h2 id="experience-title">Out of the editor.<br /><span>Into the field.</span></h2><p>Learning through real sensors, flight systems, and the people who build with them.</p></div><div className="experience-list">{experience.map((item,index) => <article className="experience-row" key={item.organization}><div className="experience-time"><p>{item.dates}</p><span>{item.location}</span>{index === 0 && <span className="current-label">Current co-op</span>}</div><div><h3>{item.organization}</h3><p className="role">{item.role}</p><div className="experience-copy">{item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><p className="experience-tools">{item.tags.join(' / ')}</p></div></article>)}</div></section>

      <section className="about section-wrap" id="about" aria-labelledby="about-title"><div className="about-opening"><h2 id="about-title">Curiosity is<br />the <span>common thread.</span></h2><div><p>I like understanding the whole path: from a sensor’s electrical signal to the firmware that reads it and the software that makes it useful.</p><p>At the University of Waterloo, I’m studying Electrical Engineering and building across embedded systems, hardware testing, and automation. I work in English and Chinese.</p></div></div><div className="education"><div><h3>{profile.university}</h3><p>{profile.degree}</p><p>{profile.educationDates}</p></div><div className="education-proof"><p>{profile.termAverage}<span>Term average · {profile.academicStanding}</span></p><p className="scholarship">{profile.scholarship}</p></div></div><div className="skills-grid">{skills.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div></section>

      <section className="contact section-wrap" id="contact" aria-labelledby="contact-title"><div className="contact-top"><h2 id="contact-title">Something<br />in mind<span>?</span></h2><div><p>I’m looking for firmware and embedded engineering opportunities for May–August 2027. I’m also happy to talk about a project you’re building.</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={28} aria-hidden="true" /></a></div></div><div className="contact-bottom"><p>Good things start with a conversation.</p><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a></div></div></section>
    </main>
    <footer className="site-footer"><span>© 2026 Howard Ding</span><span>Made with care, and a little curiosity.</span><a href="#main">Back to top <ArrowUp size={16} aria-hidden="true" /></a></footer>
  </>;
}
