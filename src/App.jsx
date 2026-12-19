import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import portraitUrl from '../profile.jpeg'
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MapPin,
  ExternalLink, Trophy, BookOpen, Music2, Sparkles, BriefcaseBusiness,
  GraduationCap, Code2, Smartphone, Database, BrainCircuit, MessageCircle,
  Globe2, Terminal, GitBranch, Lightbulb, ChevronRight
} from 'lucide-react'

const waNumber = '2348149946460'
const waMessage = "Hello Erioluwa, I came across your portfolio and would like to discuss a project or opportunity with you. Please let me know when you're available. Thank you."
const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`

const projects = [
  { name:'Mote Manager', type:'AD INTELLIGENCE · MOBILE', description:'A mobile-first Meta advertising intelligence tool focused on clear performance reporting, account insights and understanding how campaigns perform over time.', status:'In development', stack:['React Native','Supabase','Meta Marketing API'], live:'', repo:'https://github.com/erioluwaadeniyi/mote-manager', featured:true },
  { name:'FinBro', type:'PERSONAL FINANCE · WEB APP', description:'A personal finance dashboard concept that helps organise everyday money activity through a simple, accessible interface.', status:'Live', stack:['React','JavaScript','LocalStorage'], live:'https://finbro-eta.vercel.app/', repo:'https://github.com/erioluwaadeniyi/FIN-BRO', featured:true },
  { name:'JobScout', type:'JOB DISCOVERY · AUTOMATION', description:'A job discovery utility that collects entry-level and graduate opportunities, supports filtering and exports structured results.', status:'Live', stack:['Python','BeautifulSoup','SQLite'], live:'https://job-scout1.netlify.app/', repo:'https://github.com/erioluwaadeniyi/Job-scout', featured:true },
]
const repositories = [
  ['Cross-platform LLM Client','AI · MODEL INTEGRATION','A unified client exploring access to cloud APIs and local language models.','https://github.com/erioluwaadeniyi/cross-platform-llm-client'],
  ['DevFest Lagos Election Intelligence','AI · GOOGLE ADK','An exploration of an AI agent for election intelligence and information access.','https://github.com/erioluwaadeniyi/devfest-lagos-election-intelligence'],
  ['FluxResponse','DEVELOPER TOOL','A lightweight tool exploring simpler responsive styling workflows.','https://github.com/erioluwaadeniyi/FluxResponse'],
  ['GlobalTech Inquiry Chatbot','AI · CHATBOT','A website-focused assistant for helping users navigate information.','https://github.com/erioluwaadeniyi/GlobalTech-Inquiry-chatbot'],
  ['Text Generator','EXPERIMENT','An interactive experiment with text generation and language tooling.','https://github.com/erioluwaadeniyi/Text-Generator'],
]
const technologies = [
  {name:'JavaScript',slug:'javascript',color:'F7DF1E',group:'Languages'},
  {name:'Python',slug:'python',color:'3776AB',group:'Languages'},
  {name:'React',slug:'react',color:'61DAFB',group:'Frontend'},
  {name:'React Native',slug:'react',color:'61DAFB',group:'Mobile'},
  {name:'Node.js',slug:'nodedotjs',color:'5FA04E',group:'Backend'},
  {name:'Express.js',slug:'express',color:'FFFFFF',group:'Backend'},
  {name:'MongoDB',slug:'mongodb',color:'47A248',group:'Database'},
  {name:'Supabase',slug:'supabase',color:'3FCF8E',group:'Database'},
  {name:'Git',slug:'git',color:'F05032',group:'Tools'},
  {name:'GitHub',slug:'github',color:'FFFFFF',group:'Tools'},
  {name:'Hugging Face',slug:'huggingface',color:'FFD21E',group:'AI tools'},
  {name:'VS Code',slug:'visualstudiocode',color:'007ACC',group:'Tools'},
  {name:'Google Colab',slug:'googlecolab',color:'F9AB00',group:'AI tools'},
  {name:'HTML5',slug:'html5',color:'E34F26',group:'Frontend'},
  {name:'CSS3',slug:'css3',color:'1572B6',group:'Frontend'},
  {name:'Expo',slug:'expo',color:'FFFFFF',group:'Mobile'},
]
const navItems = [
  ['Home','/'],['About','/about'],['Projects','/projects'],['Repositories','/repositories'],
  ['Tech Stack','/stack'],['Experience','/experience'],['Contact','/contact']
]
function TechLogo({item}) {
  return <div className="tech-logo" title={item.name}><img src={`https://cdn.simpleicons.org/${item.slug}/${item.color}`} alt="" loading="lazy"/><span>{item.name}</span></div>
}
function ScrollTop() {
  const {pathname} = useLocation()
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[pathname])
  return null
}
function Header() {
  const [open,setOpen] = useState(false)
  const close=()=>setOpen(false)
  return <header className="site-header"><div className="header-inner">
    <Link to="/" className="wordmark" onClick={close}>Erioluwa <span>Adeniyi</span></Link>
    <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'main-nav is-open':'main-nav'} aria-label="Main navigation">
      {navItems.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={close}>{label}</NavLink>)}
      <a className="nav-contact" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={close}>Let's talk <ArrowUpRight size={15}/></a>
    </nav>
  </div></header>
}
function Footer() {
  return <footer className="site-footer wrap"><Link to="/" className="wordmark">Erioluwa <span>Adeniyi</span></Link><span>SOFTWARE · PRODUCTS · AI RESEARCH</span><span>© {new Date().getFullYear()} ERIOLUWA ADENIYI</span></footer>
}
function PageIntro({index,kicker,title,copy}) {
  return <div className="page-intro"><div className="eyebrow">{index} <span>/ {kicker}</span></div><h1>{title}</h1>{copy&&<p>{copy}</p>}</div>
}
function Home() {
 return <><section className="home-hero wrap"><div className="hero-copy"><div className="eyebrow"><i/> SOFTWARE ENGINEER <span>·</span> AI RESEARCHER</div><h1>Building ideas<br/>into <em>useful</em><br/>technology<span className="accent">.</span></h1><p className="hero-lede">I'm Erioluwa Adeniyi — a software engineer, technology builder and AI researcher interested in creating practical digital products and exploring what technology makes possible.</p><div className="hero-actions"><Link className="button-primary" to="/projects">Explore my work <ArrowDownRight size={17}/></Link><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16}/></a></div><div className="location-line"><MapPin size={14}/> LAGOS, NIGERIA</div></div><div className="portrait-side"><div className="portrait-frame"><img src={portraitUrl} alt="Portrait of Erioluwa Adeniyi" className="portrait"/><div className="portrait-meta"><span>ERIOLUWA ADENIYI</span><span>BUILDING & LEARNING</span></div></div><p className="portrait-note">Curious by nature. <b>Builder by practice.</b></p></div></section>
 <section className="home-strip wrap"><span>01 / WHAT I DO</span><p>Software development <b>·</b> Product building <b>·</b> AI research</p><Link to="/about">More about me <ArrowUpRight size={15}/></Link></section>
 <section className="section wrap"><div className="section-head"><div><div className="eyebrow">02 / SELECTED WORK</div><h2>Selected projects<span className="accent">.</span></h2></div><Link to="/projects" className="text-link">All projects <ArrowUpRight size={16}/></Link></div><ProjectCards items={projects.slice(0,3)}/></section>
 <section className="home-stack"><div className="wrap home-stack-inner"><div><div className="eyebrow">03 / TECHNOLOGY</div><h2>Tools for turning<br/>ideas into reality<span className="accent">.</span></h2><Link to="/stack" className="text-link">Explore my tech stack <ArrowUpRight size={16}/></Link></div><div className="logo-cloud">{technologies.slice(0,8).map(t=><TechLogo item={t} key={t.name}/>)}</div></div></section>
 <section className="section wrap home-research"><div className="eyebrow">04 / RESEARCH INTEREST</div><div><Sparkles/><h2>The AI Adaptation Gap</h2><p>Exploring the distance between how quickly AI is advancing and how people, organisations and systems adapt to it.</p><Link to="/experience" className="text-link">Research & experience <ArrowUpRight size={16}/></Link></div></section>
 <section className="home-contact wrap"><div><div className="eyebrow">05 / HAVE SOMETHING IN MIND?</div><h2>Let's make<br/><em>something matter.</em></h2></div><a className="button-primary" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Message me on WhatsApp <ArrowUpRight size={16}/></a></section></>
}
function ProjectCards({items}) {
 return <div className="project-list">{items.map((p,i)=><article className="project-row" key={p.name}><span className="project-no">0{i+1}</span><div className="project-info"><div className="eyebrow">{p.type}</div><h3>{p.name}</h3><p>{p.description}</p><div className="project-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div><div className="project-links"><span className={p.status==='Live'?'status live':'status'}><i/>{p.status}</span>{p.live&&<a href={p.live} target="_blank" rel="noreferrer" aria-label={p.name+' live site'}>Live site <ExternalLink size={15}/></a>}<a href={p.repo} target="_blank" rel="noreferrer" aria-label={p.name+' source code'}><Github size={17}/> Source</a></div></article>)}</div>
}
function About() {
 return <main className="wrap inner-page"><PageIntro index="01" kicker="ABOUT" title={<>A little about<br/><em>how I think.</em></>} copy="I build software, explore emerging technology and enjoy turning ideas into practical experiences."/><div className="about-layout"><img src={portraitUrl} alt="Erioluwa Adeniyi" className="about-portrait"/><div className="prose"><div className="eyebrow">THE PERSON BEHIND THE WORK</div><h2>Curiosity is usually where the work begins.</h2><p>I'm Erioluwa Adeniyi, a software engineer and technology builder based in Lagos, Nigeria. I enjoy understanding how things work, identifying problems worth solving and building digital products that make an idea useful.</p><p>My work and learning span backend development, web and mobile applications, databases, product thinking and artificial intelligence. I value practical experimentation: learning a technology by applying it, testing an idea and improving the result.</p><p>Beyond writing code, I'm interested in the wider effect of technology — especially how people and organisations adapt as artificial intelligence becomes more capable and more accessible.</p><div className="facts-grid"><div><span>PROFESSIONAL IDENTITY</span><b>Software Engineer</b></div><div><span>EDUCATION</span><b>Diploma in Software Engineering</b></div><div><span>LOCATION</span><b>Lagos, Nigeria</b></div><div><span>INTEREST AREAS</span><b>Software · Products · AI</b></div></div></div></div><div className="interests-block"><div className="eyebrow">OUTSIDE THE WORK</div><h2>Other things I enjoy<span className="accent">.</span></h2><div className="interest-cards"><article><Trophy/><h3>Football</h3><p>The game, the competition and the stories around it.</p></article><article><BookOpen/><h3>Reading</h3><p>Making room for new ideas, perspectives and learning.</p></article><article><Music2/><h3>Music</h3><p>A constant part of how I focus, think and recharge.</p></article></div></div></main>
}
function Projects() {
 return <main className="wrap inner-page"><PageIntro index="02" kicker="PROJECTS" title={<>Work built around<br/><em>real utility.</em></>} copy="A selection of products and experiments. Each project represents a problem, an idea or a capability explored through building."/><ProjectCards items={projects}/><div className="note-panel"><Lightbulb/><div><h3>How I approach building</h3><p>Start with the problem, keep the experience understandable, choose technology for a reason and improve through iteration.</p></div></div></main>
}
function Repositories() {
 return <main className="wrap inner-page"><PageIntro index="03" kicker="GITHUB" title={<>Open work.<br/><em>Ongoing exploration.</em></>} copy="A curated selection of public repositories, experiments and developer tools. Visit GitHub for the wider collection."/><div className="repo-grid">{repositories.map((r,i)=><a href={r[3]} target="_blank" rel="noreferrer" className="repo-card" key={r[0]}><div className="repo-card-top"><span>REPOSITORY / 0{i+1}</span><Github/></div><div className="eyebrow">{r[1]}</div><h3>{r[0]}</h3><p>{r[2]}</p><div className="repo-open">View repository <ArrowUpRight size={16}/></div></a>)}</div><a className="button-outline repo-profile" href="https://github.com/erioluwaadeniyi?tab=repositories" target="_blank" rel="noreferrer"><Github size={17}/> Browse all public repositories <ArrowUpRight size={16}/></a></main>
}
function Stack() {
 const groups=['Languages','Frontend','Mobile','Backend','Database','AI tools','Tools']
 return <main className="wrap inner-page"><PageIntro index="04" kicker="TECH STACK" title={<>The tools behind<br/><em>the work.</em></>} copy="Technologies I use, study and explore across software engineering, product development and AI."/><div className="stack-groups">{groups.map(group=><section className="stack-group" key={group}><div><div className="eyebrow">TECHNOLOGY</div><h2>{group}</h2></div><div className="stack-logos">{technologies.filter(t=>t.group===group).map(t=><TechLogo item={t} key={t.name}/>)}</div></section>)}</div><p className="stack-footnote">The technology choices on a project depend on its requirements. This is a snapshot of my current toolkit, not a claim of equal depth in every tool.</p></main>
}
function Experience() {
 return <main className="wrap inner-page"><PageIntro index="05" kicker="EXPERIENCE & RESEARCH" title={<>Learning through<br/><em>building.</em></>} copy="My professional direction combines software engineering, hands-on product work and ongoing exploration of artificial intelligence."/><div className="timeline"><article><div className="timeline-icon"><BriefcaseBusiness/></div><div><div className="eyebrow">PROFESSIONAL EXPERIENCE</div><h2>Meta Ads Manager</h2><h3>Pronext Manpower</h3><p>Working with digital advertising campaigns, performance monitoring and audience engagement. Applying a data-aware approach to understanding campaign results and making campaign decisions.</p></div></article><article><div className="timeline-icon"><GraduationCap/></div><div><div className="eyebrow">EDUCATION</div><h2>Diploma in Software Engineering</h2><h3>Software Engineering</h3><p>Formal training in software engineering, complemented by independent study, practical development and building software projects.</p></div></article><article><div className="timeline-icon"><BrainCircuit/></div><div><div className="eyebrow">RESEARCH INTEREST</div><h2>The AI Adaptation Gap</h2><h3>AI research & exploration</h3><p>Exploring the gap between rapid AI development and the ability of people, organisations and institutions to understand, adopt and adapt to these systems responsibly.</p></div></article></div></main>
}
function Contact() {
 return <main className="wrap inner-page contact-page"><PageIntro index="06" kicker="CONTACT" title={<>Have a project<br/>in mind? <em>Let's talk.</em></>} copy="For collaborations, software projects, technical discussions or opportunities, use any of the channels below."/><div className="contact-grid"><a className="contact-card whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle/><div><span>WHATSAPP</span><h2>Start a conversation</h2><p>Opens WhatsApp with a pre-filled introduction so you can send your message directly.</p></div><ArrowUpRight/></a><a className="contact-card" href="mailto:erioluwaadeniyi06@gmail.com"><Mail/><div><span>EMAIL</span><h2>erioluwaadeniyi06@gmail.com</h2><p>For detailed enquiries, project briefs and professional correspondence.</p></div><ArrowUpRight/></a><a className="contact-card" href="https://github.com/erioluwaadeniyi" target="_blank" rel="noreferrer"><Github/><div><span>GITHUB</span><h2>Explore my code</h2><p>Browse public repositories, experiments and projects.</p></div><ArrowUpRight/></a><a className="contact-card" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/><div><span>LINKEDIN</span><h2>Professional network</h2><p>Connect for professional conversations and opportunities.</p></div><ArrowUpRight/></a></div><p className="contact-location"><MapPin size={15}/> Based in Lagos, Nigeria</p></main>
}
function NotFound(){return <main className="wrap inner-page"><PageIntro index="404" kicker="NOT FOUND" title={<>This page isn't<br/><em>here.</em></>}/><Link className="button-primary" to="/">Back to home <ArrowUpRight size={16}/></Link></main>}
function AppShell(){return <><ScrollTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/repositories" element={<Repositories/>}/><Route path="/stack" element={<Stack/>}/><Route path="/experience" element={<Experience/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
export default function App(){return <BrowserRouter><AppShell/></BrowserRouter>}
