import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation, useParams } from 'react-router-dom'
import portraitUrl from '../profile.jpeg'
import {
  ArrowDownRight, ArrowLeft, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MapPin,
  ExternalLink, Trophy, BookOpen, Music2, Sparkles, BriefcaseBusiness, GraduationCap,
  Code2, Smartphone, Database, BrainCircuit, MessageCircle, Lightbulb, Layers3,
  Target, Workflow, CheckCircle2
} from 'lucide-react'

const waNumber = '2347059101642'
const waMessage = "Hello Erioluwa, I came across your portfolio and would like to discuss a project or opportunity with you. Please let me know when you're available. Thank you."
const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`

const projects = [
  {
    slug:'mote-manager', name:'Mote Manager', type:'AD INTELLIGENCE · MOBILE PRODUCT',
    description:'A mobile-first Meta advertising intelligence tool focused on clear performance reporting, account insights and understanding how campaigns perform over time.',
    status:'In development', stack:['React Native','Expo','Supabase','Meta Marketing API'],
    live:'', repo:'https://github.com/erioluwaadeniyi/mote-manager',
    overview:'Mote Manager is a mobile application being developed to make Meta advertising performance easier to monitor and understand. The product is centred on bringing ad account reporting and useful performance context into a focused mobile experience.',
    challenge:'Advertising performance data can be difficult to monitor consistently when results are spread across accounts, campaigns and reporting periods. The product aims to make recurring performance checks easier to access and interpret.',
    approach:'The current direction connects a user’s Meta advertising account and presents reporting in a mobile dashboard. The product is being developed with a clear separation between the mobile experience, backend services and Meta Marketing API integration.',
    capabilities:[
      'Connect a Meta advertising account and access its available ad account data.',
      'Review performance across daily, weekly and monthly reporting periods.',
      'Inspect hourly performance changes and the current reporting window.',
      'Understand campaign and creative performance through a consolidated view.'
    ],
    implementation:'The mobile application uses React Native with Expo. Supabase is used for backend services, while Meta Marketing API integration provides the advertising data layer. The project is still in development, so the listed capabilities describe its product direction and implementation scope rather than a claim that every feature is already released.',
    role:'Product direction, application development and backend integration.'
  },
  {
    slug:'agric-app', name:'Agric App', type:'AGRICULTURE · MOBILE APPLICATION',
    description:'A mobile application in the agriculture space, built with React Native and supported by a Node.js and Express.js backend with MongoDB for data storage.',
    status:'Mobile app', stack:['React Native','Node.js','Express.js','MongoDB'],
    live:'', repo:'https://github.com/erioluwaadeniyi/agric-mobile-app',
    overview:'Agric App is a mobile application project focused on the agriculture domain. It brings a mobile-first experience together with a dedicated backend, creating a foundation for agriculture-related features and workflows.',
    challenge:'Agriculture-related digital services need interfaces that are accessible on mobile devices and backend systems that can manage application data reliably. Agric App explores that mobile-and-backend structure.',
    approach:'The application is developed with React Native for the mobile experience. The backend stack uses Node.js and Express.js to provide server-side application logic, while MongoDB is used as the database.',
    capabilities:[
      'A cross-platform mobile application experience built with React Native.',
      'A Node.js and Express.js backend for server-side functionality.',
      'MongoDB as the data persistence layer.',
      'A modular foundation for building agriculture-focused application features.'
    ],
    implementation:'The mobile client is built with React Native. Server-side functionality is organised with Node.js and Express.js, with MongoDB handling data storage. The project source is available in the linked GitHub repository.',
    role:'Mobile application and backend development using the listed technologies.'
  },
  {
    slug:'finbro', name:'FinBro', type:'PERSONAL FINANCE · WEB APP',
    description:'A personal finance dashboard concept that helps organise everyday money activity through a simple, accessible interface.',
    status:'Live', stack:['React','JavaScript','LocalStorage'],
    live:'https://finbro-eta.vercel.app/', repo:'https://github.com/erioluwaadeniyi/FIN-BRO',
    overview:'FinBro is a browser-based personal finance project built around a straightforward dashboard experience. It explores how a focused interface can help people keep everyday financial information organised.',
    challenge:'Personal finance tools can become unnecessarily complicated. FinBro explores a simpler experience that keeps the interface approachable and makes information easy to review.',
    approach:'The project uses React and JavaScript for its interface and LocalStorage for browser-side persistence. This keeps the application lightweight and avoids requiring a separate application server for its current scope.',
    capabilities:[
      'A dashboard-led interface for viewing personal finance information.',
      'A client-side application built with reusable React components.',
      'Browser storage through LocalStorage for the current data model.'
    ],
    implementation:'FinBro is built with React and JavaScript. LocalStorage is used for browser-side persistence, so the current version does not require a hosted database or user account backend.',
    role:'Frontend development and product implementation.'
  },
  {
    slug:'job-scout', name:'JobScout', type:'JOB DISCOVERY · AUTOMATION',
    description:'A job discovery utility that collects entry-level and graduate opportunities, supports filtering and exports structured results.',
    status:'Live', stack:['Python','BeautifulSoup','Requests','SQLite'],
    live:'https://job-scout1.netlify.app/', repo:'https://github.com/erioluwaadeniyi/Job-scout',
    overview:'JobScout is a job discovery and web-scraping project designed to collect job opportunities and organise the resulting information in a more structured way.',
    challenge:'Finding relevant entry-level and graduate opportunities often means checking multiple pages and manually organising listings. JobScout explores a workflow for gathering and reviewing those listings in one place.',
    approach:'The project uses Python with Requests and BeautifulSoup to retrieve and parse web content. SQLite provides local structured storage, while the interface supports searching and filtering collected listings.',
    capabilities:[
      'Collect job listing information from supported web pages.',
      'Parse and organise scraped content into structured records.',
      'Search and filter listings through a simple interface.',
      'Store records in SQLite and export structured results as JSON.'
    ],
    implementation:'The scraping layer uses Python, Requests and BeautifulSoup. SQLite stores structured data locally, with JSON export available for moving or reusing collected results. The project also includes a web interface built with HTML, CSS and JavaScript.',
    role:'Project design, scraper implementation, local data storage and frontend development.'
  }
]

const repositories = [
  ['Agric App','AGRICULTURE · MOBILE APP','An agriculture-focused mobile application built with React Native and a Node.js, Express.js and MongoDB backend.','https://github.com/erioluwaadeniyi/agric-mobile-app'],
  ['Cross-platform LLM Client','AI · MODEL INTEGRATION','A unified client exploring access to cloud APIs and local language models.','https://github.com/erioluwaadeniyi/cross-platform-llm-client'],
  ['DevFest Lagos Election Intelligence','AI · GOOGLE ADK','An exploration of an AI agent for election intelligence and information access.','https://github.com/erioluwaadeniyi/devfest-lagos-election-intelligence'],
  ['FluxResponse','DEVELOPER TOOL','A lightweight tool exploring simpler responsive styling workflows.','https://github.com/erioluwaadeniyi/FluxResponse'],
  ['GlobalTech Inquiry Chatbot','AI · CHATBOT','A website-focused assistant for helping users navigate information.','https://github.com/erioluwaadeniyi/GlobalTech-Inquiry-chatbot'],
  ['Text Generator','EXPERIMENT','An interactive experiment with text generation and language tooling.','https://github.com/erioluwaadeniyi/Text-Generator']
]

const technologies = [
  {name:'JavaScript',slug:'javascript',color:'F7DF1E',group:'Languages'},
  {name:'Python',slug:'python',color:'3776AB',group:'Languages'},
  {name:'PHP',slug:'php',color:'777BB4',group:'Languages',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg'},
  {name:'HTML5',slug:'html5',color:'E34F26',group:'Frontend & Styling'},
  {name:'CSS3',slug:'css3',color:'1572B6',group:'Frontend & Styling',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',fallback:'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg'},
  {name:'React',slug:'react',color:'61DAFB',group:'Frontend & Styling'},
  {name:'Bootstrap',slug:'bootstrap',color:'7952B3',group:'Frontend & Styling',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg'},
  {name:'React Native',slug:'react',color:'61DAFB',group:'Mobile Development'},
  {name:'Expo',slug:'expo',color:'FFFFFF',group:'Mobile Development'},
  {name:'Node.js',slug:'nodedotjs',color:'5FA04E',group:'Backend Development'},
  {name:'Express.js',slug:'express',color:'FFFFFF',group:'Backend Development'},
  {name:'MySQL',slug:'mysql',color:'4479A1',group:'Databases',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'},
  {name:'SQLite',slug:'sqlite',color:'003B57',group:'Databases',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg'},
  {name:'MongoDB',slug:'mongodb',color:'47A248',group:'Databases'},
  {name:'Supabase',slug:'supabase',color:'3FCF8E',group:'Databases'},
  {name:'Pandas',slug:'pandas',color:'150458',group:'Data & AI',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg'},
  {name:'Hugging Face',slug:'huggingface',color:'FFD21E',group:'Data & AI'},
  {name:'Google Colab',slug:'googlecolab',color:'F9AB00',group:'Data & AI'},
  {name:'Figma',slug:'figma',color:'F24E1E',group:'Design & Productivity',logo:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'},
  {name:'VS Code',slug:'visualstudiocode',color:'007ACC',group:'Design & Productivity'},
  {name:'Git',slug:'git',color:'F05032',group:'Design & Productivity'},
  {name:'GitHub',slug:'github',color:'FFFFFF',group:'Design & Productivity'},
  {name:'Meta Ads Manager',slug:'meta',color:'0866FF',group:'Advertising & Analytics',fallback:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg'}
]

const navItems = [
  ['Home','/'],['About','/about'],['Projects','/projects'],['Repositories','/repositories'],
  ['Tech Stack','/stack'],['Experience','/experience'],['Contact','/contact']
]

function TechLogo({item}) {
  const [logoSrc,setLogoSrc] = useState(item.logo || `https://cdn.simpleicons.org/${item.slug}/${item.color}`)
  const [fallbackUsed,setFallbackUsed] = useState(false)
  const handleLogoError = () => {
    if (!fallbackUsed && (item.fallback || item.slug==='css3')) {
      setFallbackUsed(true)
      setLogoSrc(item.fallback || 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg')
    }
  }
  return <div className="tech-logo" title={item.name}>
    <img src={logoSrc} alt={`${item.name} official logo`} loading="lazy" onError={handleLogoError}/>
    <span>{item.name}</span>
  </div>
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
 return <>
  <section className="home-hero wrap">
    <div className="hero-copy"><div className="eyebrow"><i/> SOFTWARE ENGINEER <span>·</span> AI RESEARCHER</div>
      <h1>Building ideas<br/>into <em>useful</em><br/>technology<span className="accent">.</span></h1>
      <p className="hero-lede">I'm Erioluwa Adeniyi — a Software Developer, Product Designer and Meta Ads Manager. I build practical digital products and explore how technology, especially AI, can solve real-world problems.</p>
      <div className="hero-actions"><Link className="button-primary" to="/projects">Explore my work <ArrowDownRight size={17}/></Link><Link className="button-outline" to="/about">About me <ArrowUpRight size={16}/></Link><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16}/></a></div>
      <div className="location-line"><MapPin size={14}/> LAGOS, NIGERIA</div>
    </div>
    <div className="portrait-side"><div className="portrait-frame"><img src={portraitUrl} alt="Portrait of Erioluwa Adeniyi" className="portrait"/><div className="portrait-meta"><span>ERIOLUWA ADENIYI</span><span>BUILDING & LEARNING</span></div></div><p className="portrait-note">Curious by nature. <b>Builder by practice.</b></p></div>
  </section>
  <section className="home-strip wrap"><span>01 / WHAT I DO</span><p>Software development <b>·</b> Product building <b>·</b> AI research</p><Link to="/about">More about me <ArrowUpRight size={15}/></Link></section>
  <section className="section wrap"><div className="section-head"><div><div className="eyebrow">02 / SELECTED WORK</div><h2>Selected projects<span className="accent">.</span></h2></div><Link to="/projects" className="text-link">All projects <ArrowUpRight size={16}/></Link></div><ProjectCards items={projects}/></section>
  <section className="home-stack"><div className="wrap home-stack-inner"><div><div className="eyebrow">03 / TECHNOLOGY</div><h2>Tools for turning<br/>ideas into reality<span className="accent">.</span></h2><Link to="/stack" className="text-link">Explore my tech stack <ArrowUpRight size={16}/></Link></div><div className="logo-cloud">{technologies.slice(0,12).map(t=><TechLogo item={t} key={t.name}/>)}</div></div></section>
  <section className="section wrap home-research"><div className="eyebrow">04 / RESEARCH INTEREST</div><div><Sparkles/><h2>The AI Adaptation Gap</h2><p>AI capabilities are advancing quickly. The harder question is whether people, businesses and institutions can understand, adopt and adapt to those changes. That gap is the focus of my research interest.</p><Link to="/research/ai-adaptation-gap" className="button-outline research-cta">Read more about my research <ArrowUpRight size={16}/></Link></div></section>
  <section className="home-contact wrap"><div><div className="eyebrow">05 / HAVE SOMETHING IN MIND?</div><h2>Let's make<br/><em>something matter.</em></h2></div><a className="button-primary" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Message me on WhatsApp <ArrowUpRight size={16}/></a></section>
 </>
}
function ProjectCards({items}) {
 return <div className="project-list">{items.map((p,i)=><article className="project-row" key={p.slug}>
  <span className="project-no">0{i+1}</span>
  <div className="project-info"><div className="eyebrow">{p.type}</div><h3>{p.name}</h3><p>{p.description}</p><div className="project-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div>
  <div className="project-links"><span className={p.status==='Live'?'status live':'status'}><i/>{p.status}</span>{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live site <ExternalLink size={15}/></a>}<Link to={`/projects/${p.slug}`}>Case study <ArrowUpRight size={16}/></Link><a href={p.repo} target="_blank" rel="noreferrer"><Github size={17}/> Source</a></div>
 </article>)}</div>
}
function ProjectDetail() {
 const {slug}=useParams()
 const project=projects.find(p=>p.slug===slug)
 if(!project) return <NotFound/>
 return <main className="wrap inner-page project-detail-page">
  <Link to="/projects" className="back-link"><ArrowLeft size={15}/> Back to all projects</Link>
  <PageIntro index="PROJECT CASE STUDY" kicker={project.type} title={<>{project.name}<span className="accent">.</span></>} copy={project.description}/>
  <div className="project-detail-meta"><span className={project.status==='Live'?'status live':'status'}><i/>{project.status}</span><div className="project-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div></div>
  <div className="detail-content">
    <section className="detail-overview"><div className="eyebrow">01 / OVERVIEW</div><h2>What the project is</h2><p>{project.overview}</p></section>
    <section className="detail-two-col"><article><div className="eyebrow">02 / THE PROBLEM</div><h2>The challenge</h2><p>{project.challenge}</p></article><article><div className="eyebrow">03 / THE APPROACH</div><h2>How it is approached</h2><p>{project.approach}</p></article></section>
    <section className="detail-capabilities"><div className="eyebrow">04 / PRODUCT SCOPE</div><h2>Key capabilities</h2><div className="capability-list">{project.capabilities.map((item,i)=><div key={item}><CheckCircle2/><span>{item}</span></div>)}</div></section>
    <section className="detail-implementation"><div className="eyebrow">05 / TECHNOLOGY & IMPLEMENTATION</div><h2>How it is built</h2><p>{project.implementation}</p><div className="project-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div></section>
    <section className="detail-role"><div className="eyebrow">06 / CONTRIBUTION</div><h2>My role</h2><p>{project.role}</p></section>
  </div>
  <div className="detail-actions">{project.live&&<a className="button-primary" href={project.live} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={16}/></a>}<a className="button-outline" href={project.repo} target="_blank" rel="noreferrer"><Github size={17}/> View source code <ArrowUpRight size={16}/></a></div>
  <div className="next-projects"><div><div className="eyebrow">KEEP EXPLORING</div><h2>More projects<span className="accent">.</span></h2></div><Link to="/projects" className="text-link">View all projects <ArrowUpRight size={16}/></Link></div>
 </main>
}
function About() {
 return <main className="wrap inner-page"><PageIntro index="01" kicker="ABOUT ME" title={<>Software Developer.<br/><em>Product Designer.</em></>} copy="I am Erioluwa Adeniyi — a Software Developer, Product Designer and Meta Ads Manager, interested in building useful digital products and connecting technology with real-world needs."/><div className="about-layout"><img src={portraitUrl} alt="Erioluwa Adeniyi" className="about-portrait"/><div className="prose"><div className="eyebrow">THE PERSON BEHIND THE WORK</div><h2>Curiosity is usually where the work begins.</h2><p>I'm Erioluwa Adeniyi, a Software Developer, Product Designer and Meta Ads Manager based in Lagos, Nigeria. I enjoy understanding how things work, identifying problems worth solving and building digital products that make an idea useful.</p><p>My work and learning span backend development, web and mobile applications, databases, product thinking and artificial intelligence. I value practical experimentation: learning a technology by applying it, testing an idea and improving the result.</p><p>Beyond writing code, I'm interested in the wider effect of technology — especially how people and organisations adapt as artificial intelligence becomes more capable and more accessible.</p><div className="facts-grid"><div><span>PROFESSIONAL IDENTITY</span><b>Software Developer · Product Designer · Meta Ads Manager</b></div><div><span>EDUCATION</span><b>Diploma in Software Engineering</b></div><div><span>LOCATION</span><b>Lagos, Nigeria</b></div><div><span>INTEREST AREAS</span><b>Software · Products · AI</b></div></div></div></div><div className="interests-block"><div className="eyebrow">OUTSIDE THE WORK</div><h2>Other things I enjoy<span className="accent">.</span></h2><div className="interest-cards"><article><Trophy/><h3>Football</h3><p>The game, the competition and the stories around it.</p></article><article><BookOpen/><h3>Reading</h3><p>Making room for new ideas, perspectives and learning.</p></article><article><Music2/><h3>Music</h3><p>A constant part of how I focus, think and recharge.</p></article></div></div></main>
}
function Research() { return <main className="wrap inner-page research-page"><Link to="/" className="back-link"><ArrowLeft size={15}/> Back to home</Link><PageIntro index="RESEARCH NOTE" kicker="AI & SOCIETY" title={<>The AI<br/><em>Adaptation Gap.</em></>} copy="AI is moving quickly. Human, organisational and institutional adaptation does not always move at the same speed."/><section className="research-lead"><div className="research-number">01 <span>/ THE CENTRAL QUESTION</span></div><h2>What happens when technology advances faster than our ability to adapt?</h2><p>The AI Adaptation Gap describes the distance between the pace at which artificial intelligence develops and the pace at which people, businesses, educators and institutions understand it, adopt it and adjust their ways of working.</p></section><section className="research-columns"><article><div className="eyebrow">02 / WHY IT MATTERS</div><h2>Access is not the same as adaptation.</h2><p>Having access to an AI tool does not automatically mean someone knows when to use it, how to evaluate its output, how to integrate it into a workflow or how to manage its risks. The gap appears in skills, infrastructure, trust, policy and organisational readiness.</p></article><article><div className="eyebrow">03 / WHAT I WANT TO EXPLORE</div><h2>Understand the layers of change.</h2><p>My research interest is to examine how individuals and organisations respond to AI adoption: what helps them adapt, what creates friction, and how education, practical experience and responsible implementation can reduce the distance.</p></article></section><section className="research-framework"><div className="eyebrow">04 / AREAS OF EXPLORATION</div><div className="research-points"><div><span>01</span><section><h3>Awareness & understanding</h3><p>Can people explain what AI systems can and cannot do?</p></section></div><div><span>02</span><section><h3>Skills & practical use</h3><p>Do people have the skills to apply AI effectively in real tasks?</p></section></div><div><span>03</span><section><h3>Organisational readiness</h3><p>Are workflows, infrastructure and teams prepared for adoption?</p></section></div><div><span>04</span><section><h3>Trust, governance & impact</h3><p>Can AI be adopted with appropriate evaluation, accountability and safeguards?</p></section></div></div></section><section className="research-outcome"><div className="eyebrow">05 / THE BIGGER PICTURE</div><h2>Closing the gap is not just about using more AI.</h2><p>It is about building the knowledge, judgement, systems and confidence required to use AI meaningfully. This is an evolving research interest, and I intend to develop it through continued study, observation and practical work.</p><Link to="/about" className="button-outline"><ArrowLeft size={15}/> About me</Link></section></main> } function Projects() {
 return <main className="wrap inner-page"><PageIntro index="02" kicker="PROJECTS" title={<>Work built around<br/><em>real utility.</em></>} copy="Explore each project in more depth: its purpose, the problem it addresses, the product scope, implementation choices and my contribution."/><ProjectCards items={projects}/><div className="note-panel"><Lightbulb/><div><h3>How I approach building</h3><p>Start with the problem, keep the experience understandable, choose technology for a reason and improve through iteration.</p></div></div></main>
}
function Repositories() {
 return <main className="wrap inner-page"><PageIntro index="03" kicker="GITHUB" title={<>Open work.<br/><em>Ongoing exploration.</em></>} copy="A curated selection of public repositories, experiments and developer tools. Visit GitHub for the wider collection."/><div className="repo-grid">{repositories.map((r,i)=><a href={r[3]} target="_blank" rel="noreferrer" className="repo-card" key={r[0]}><div className="repo-card-top"><span>REPOSITORY / 0{i+1}</span><Github/></div><div className="eyebrow">{r[1]}</div><h3>{r[0]}</h3><p>{r[2]}</p><div className="repo-open">View repository <ArrowUpRight size={16}/></div></a>)}</div><a className="button-outline repo-profile" href="https://github.com/erioluwaadeniyi?tab=repositories" target="_blank" rel="noreferrer"><Github size={17}/> Browse all public repositories <ArrowUpRight size={16}/></a></main>
}
function Stack() {
 const groups=['Languages','Frontend & Styling','Mobile Development','Backend Development','Databases','Data & AI','Design & Productivity','Advertising & Analytics']
 return <main className="wrap inner-page"><PageIntro index="04" kicker="TECH STACK" title={<>The tools behind<br/><em>the work.</em></>} copy="A broader view of the languages, frameworks, databases, data tools, design software and advertising platforms I work with or explore."/><div className="stack-groups">{groups.map(group=><section className="stack-group" key={group}><div><div className="eyebrow">TOOLKIT</div><h2>{group}</h2></div><div className="stack-logos">{technologies.filter(t=>t.group===group).map(t=><TechLogo item={t} key={t.name}/>)}</div></section>)}</div><p className="stack-footnote">This is a snapshot of my toolkit across projects and learning. It does not imply equal depth or professional certification in every technology.</p></main>
}
function Experience() {
 return <main className="wrap inner-page"><PageIntro index="05" kicker="EXPERIENCE & RESEARCH" title={<>Learning through<br/><em>building.</em></>} copy="My professional direction combines software engineering, hands-on product work, digital advertising and ongoing exploration of artificial intelligence."/><div className="timeline"><article><div className="timeline-icon"><BriefcaseBusiness/></div><div><div className="eyebrow">PROFESSIONAL EXPERIENCE</div><h2>Meta Ads Manager</h2><h3>Pronext Manpower</h3><p>Working with digital advertising campaigns, performance monitoring and audience engagement. Applying a data-aware approach to understanding campaign results and making campaign decisions.</p></div></article><article><div className="timeline-icon"><GraduationCap/></div><div><div className="eyebrow">EDUCATION</div><h2>Diploma in Software Engineering</h2><h3>Software Engineering</h3><p>Formal training in software engineering, complemented by independent study, practical development and building software projects.</p></div></article><article><div className="timeline-icon"><BrainCircuit/></div><div><div className="eyebrow">RESEARCH INTEREST</div><h2>The AI Adaptation Gap</h2><h3>AI research & exploration</h3><p>Exploring the gap between rapid AI development and the ability of people, organisations and institutions to understand, adopt and adapt to these systems responsibly.</p></div></article></div></main>
}
function Contact() {
 return <main className="wrap inner-page contact-page"><PageIntro index="06" kicker="CONTACT" title={<>Have a project<br/>in mind? <em>Let's talk.</em></>} copy="For collaborations, software projects, technical discussions or opportunities, use any of the channels below."/><div className="contact-grid"><a className="contact-card whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle/><div><span>WHATSAPP</span><h2>Start a conversation</h2><p>Opens WhatsApp with a pre-filled introduction so you can send your message directly.</p></div><ArrowUpRight/></a><a className="contact-card" href="mailto:erioluwaadeniyi06@gmail.com"><Mail/><div><span>EMAIL</span><h2>erioluwaadeniyi06@gmail.com</h2><p>For detailed enquiries, project briefs and professional correspondence.</p></div><ArrowUpRight/></a><a className="contact-card" href="https://github.com/erioluwaadeniyi" target="_blank" rel="noreferrer"><Github/><div><span>GITHUB</span><h2>Explore my code</h2><p>Browse public repositories, experiments and projects.</p></div><ArrowUpRight/></a><a className="contact-card" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/><div><span>LINKEDIN</span><h2>Professional network</h2><p>Connect for professional conversations and opportunities.</p></div><ArrowUpRight/></a></div><p className="contact-location"><MapPin size={15}/> Based in Lagos, Nigeria</p></main>
}
function NotFound(){return <main className="wrap inner-page"><PageIntro index="404" kicker="NOT FOUND" title={<>This page isn't<br/><em>here.</em></>}/><Link className="button-primary" to="/">Back to home <ArrowUpRight size={16}/></Link></main>}
function AppShell(){return <><ScrollTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/research/ai-adaptation-gap" element={<Research/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="/repositories" element={<Repositories/>}/><Route path="/stack" element={<Stack/>}/><Route path="/experience" element={<Experience/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
export default function App(){return <BrowserRouter><AppShell/></BrowserRouter>}
