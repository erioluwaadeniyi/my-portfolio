import { useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Database, Smartphone, BriefcaseBusiness, Music2,
  BookOpen, Trophy, MapPin, Sparkles, ExternalLink, GraduationCap
} from 'lucide-react'

const projects = [
  {
    number: '01', name: 'Mote Manager', category: 'AD INTELLIGENCE / MOBILE',
    description: 'A mobile-first tool for understanding Meta advertising performance, with daily reporting and hourly result tracking.',
    stack: ['React Native', 'Supabase', 'Meta Marketing API'],
    status: 'In development', href: 'https://github.com/erioluwaadeniyi/mote-manager',
  },
  {
    number: '02', name: 'FinBro', category: 'PERSONAL FINANCE / WEB',
    description: 'A personal finance dashboard concept designed to make everyday money activity easier to organise and understand.',
    stack: ['React', 'JavaScript', 'LocalStorage'],
    status: 'Live', href: 'https://finbro-eta.vercel.app/',
  },
  {
    number: '03', name: 'JobScout', category: 'AUTOMATION / WEB',
    description: 'A job discovery tool that collects listings, supports searching and filtering, and exports structured results.',
    stack: ['Python', 'BeautifulSoup', 'SQLite'],
    status: 'Live', href: 'https://job-scout1.netlify.app/',
    repo: 'https://github.com/erioluwaadeniyi/Job-scout',
  },
]

const skills = [
  { icon: Code2, title: 'Backend development', items: 'Node.js · Express.js · REST APIs' },
  { icon: Smartphone, title: 'Mobile development', items: 'React Native · Expo' },
  { icon: Database, title: 'Databases & backend services', items: 'MongoDB · Supabase · SQL' },
  { icon: BrainCircuit, title: 'AI research & exploration', items: 'AI systems · Research · Prototyping' },
]

const tools = ['JavaScript', 'React', 'React Native', 'Node.js', 'Express.js', 'Python', 'MongoDB', 'Supabase', 'Git & GitHub', 'VS Code', 'Google Colab', 'Hugging Face']

const interests = [
  { icon: Trophy, title: 'Football', text: 'Following the game, the competition, and the stories around it.' },
  { icon: BookOpen, title: 'Reading', text: 'Making room for new ideas, perspectives, and continuous learning.' },
  { icon: Music2, title: 'Music', text: 'A constant part of how I focus, think, and recharge.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const nav = [['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Beyond work', '#interests'], ['Contact', '#contact']]

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>AE<span>.</span></a>
        <nav className={menuOpen ? 'navigation open' : 'navigation'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><i /> SOFTWARE ENGINEER <span>·</span> AI RESEARCHER</div>
            <h1>Ideas into<br /><em>useful</em> technology<span className="lime">.</span></h1>
            <p className="hero-lede">I'm Adeniyi Erioluwa — a software engineering student, technology builder, and AI researcher interested in creating practical digital products and exploring what technology makes possible.</p>
            <div className="hero-buttons">
              <a className="primary-button" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="plain-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-location"><MapPin size={14} /> LAGOS, NIGERIA</div>
          </div>
          <div className="portrait-column">
            <div className="portrait-frame">
              <div className="portrait-outline" />
              <img src="/profile.jpeg" alt="Portrait of Adeniyi Erioluwa" className="portrait" />
              <div className="portrait-label"><span>AE / 001</span><span>BUILDING & LEARNING</span></div>
            </div>
            <div className="portrait-caption"><span>Curious by nature.</span><span>Builder by practice.</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="about section wrap" id="about">
          <div className="section-kicker">01 <span>/ ABOUT ME</span></div>
          <div className="about-grid">
            <div><p className="micro-label">A LITTLE CONTEXT</p><h2>Technology is how I turn curiosity into something real.</h2></div>
            <div className="about-copy">
              <p>I'm a Software Engineering student and technology builder interested in creating useful digital products, exploring artificial intelligence through research, and solving real-world problems with technology.</p>
              <p>I enjoy taking an idea from an early concept and turning it into something people can actually interact with. My interests span software development, product building, backend systems, mobile applications, and AI research.</p>
              <div className="profile-facts">
                <div><span>FIELD</span><strong>Software Engineering</strong></div>
                <div><span>FOCUS</span><strong>Software · Product · AI</strong></div>
                <div><span>BASED IN</span><strong>Lagos, Nigeria</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="projects section wrap" id="projects">
          <div className="section-heading"><div><div className="section-kicker">02 <span>/ SELECTED WORK</span></div><h2>Things I've been building<span className="lime">.</span></h2></div><p>Selected projects, experiments, and<br />products in progress.</p></div>
          <div className="project-list">
            {projects.map(p => <article className="project" key={p.number}>
              <span className="project-number">{p.number}</span>
              <div className="project-content"><div className="micro-label">{p.category}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div></div>
              <div className="project-action"><span className={p.status === 'Live' ? 'live status' : 'status'}><i />{p.status}</span><div>{p.repo && <a href={p.repo} target="_blank" rel="noreferrer" aria-label="Source code"><Github size={17} /></a>}<a href={p.href} target="_blank" rel="noreferrer" aria-label={'Open ' + p.name}><ArrowUpRight size={19} /></a></div></div>
            </article>)}
          </div>
        </section>

        <section className="skills section wrap" id="skills">
          <div className="section-kicker">03 <span>/ WHAT I WORK WITH</span></div>
          <div className="skills-grid">
            <div className="skills-intro"><p className="micro-label">CAPABILITIES</p><h2>Building across<br />the stack<span className="lime">.</span></h2><p>I enjoy working across different layers of a product — from application logic and data to the user experience.</p></div>
            <div className="skill-list">{skills.map(({icon:Icon,title,items},i) => <div className="skill" key={title}><span className="skill-index">0{i+1}</span><Icon size={21}/><div><h3>{title}</h3><p>{items}</p></div><ArrowUpRight className="skill-arrow" size={16}/></div>)}</div>
          </div>
          <div className="toolkit"><div className="micro-label">TECHNOLOGIES & TOOLS</div><div className="tool-tags">{tools.map(t => <span key={t}>{t}</span>)}</div></div>
        </section>

        <section className="research section wrap">
          <div className="section-kicker">04 <span>/ RESEARCH</span></div>
          <div className="research-panel"><div className="research-symbol"><Sparkles size={22}/></div><div><p className="micro-label">CURRENT RESEARCH INTEREST</p><h2>The AI Adaptation Gap</h2><p>Exploring the gap between the rapid development of artificial intelligence and the ability of people, organisations, and systems to meaningfully adapt to it.</p><a href="https://www.linkedin.com/in/erioluwa-adeniyi" target="_blank" rel="noreferrer">Research & writing on LinkedIn <ArrowUpRight size={15}/></a></div><span className="research-stamp">R&amp;D</span></div>
        </section>

        <section className="interests section wrap" id="interests">
          <div className="section-heading"><div><div className="section-kicker">05 <span>/ OUTSIDE THE WORK</span></div><h2>Life beyond the screen<span className="lime">.</span></h2></div><p>What I enjoy when I'm not<br />building something.</p></div>
          <div className="interest-grid">{interests.map(({icon:Icon,title,text}) => <article className="interest-card" key={title}><Icon size={23}/><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="experience section wrap">
          <div className="section-kicker">06 <span>/ EXPERIENCE & LEARNING</span></div>
          <div className="experience-row"><div><p className="micro-label">PROFESSIONAL EXPERIENCE</p><h3>Meta Ads Manager</h3><p className="experience-place">Pronext Manpower</p></div><div className="experience-detail"><span>2026 — PRESENT</span><p>Working with digital advertising campaigns, performance monitoring, and audience engagement. Bringing a data-aware approach to campaign decisions.</p></div></div>
          <div className="experience-row"><div><p className="micro-label">EDUCATION</p><h3>Software Engineering</h3><p className="experience-place">Global Tech Institute</p></div><div className="experience-detail"><span>2025 — 2027</span><p>Developing practical software engineering foundations through technical learning and hands-on projects.</p></div></div>
        </section>

        <section className="contact section wrap" id="contact">
          <div className="section-kicker">07 <span>/ CONTACT</span></div>
          <div className="contact-main"><p className="micro-label">HAVE AN IDEA, PROJECT, OR OPPORTUNITY?</p><h2>Let's build<br />what's <em>next.</em></h2><a className="email-link" href="mailto:erioluwaadeniyi06@gmail.com">erioluwaadeniyi06@gmail.com <ArrowUpRight size={18}/></a><div className="socials"><a href="https://github.com/erioluwaadeniyi" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ExternalLink size={12}/></a><a href="https://www.linkedin.com/in/erioluwa-adeniyi" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={12}/></a><a href="mailto:erioluwaadeniyi06@gmail.com"><Mail size={16}/> Email <ExternalLink size={12}/></a></div></div>
        </section>
      </main>
      <footer className="footer wrap"><a className="brand" href="#home">AE<span>.</span></a><span>DESIGNED & BUILT WITH INTENTION</span><span>© {new Date().getFullYear()} ADENIYI ERIOLUWA</span></footer>
    </div>
  )
}

export default App