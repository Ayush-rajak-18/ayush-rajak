import React, { useEffect, useState } from "react";
import { NavLink, Route, Routes, useLocation, useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness,
  Code2, Coffee, Download, ExternalLink, Github, GraduationCap, Mail, MapPin,
  Menu, Moon, Phone, Sparkles, Sun, X, Zap, Globe, Layers3, MessageCircle, Linkedin, Instagram, Copy, Check, Share2
} from "lucide-react";
import { profile, projects, skills, experience, education, certifications, codingProfiles, socialLinks } from "./data";

const fade = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: .55 } } };

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function Header({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const links = [["Home", "/"], ["Projects", "/projects"], ["Coding", "/coding"], ["About", "/about"], ["Contact", "/contact"], ["Tea for me", "/tea"]];
  return <header className="site-header">
    <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">A.</span><span>ayush<span className="brand-muted">.dev</span></span></Link>
    <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav nav-open" : "nav"}>
      {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
      <button className="icon-button theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">{theme === "dark" ? <Sun/> : <Moon/>}</button>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div><span className="brand-mark small">A.</span><span>Designed & built by <b>Ayush Rajak</b></span></div>
    <span>© {new Date().getFullYear()} · Crafted with React</span>
    <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
  </footer>;
}

function SectionHeading({ kicker, title, text, action }) {
  return <div className="section-heading"><div><p className="eyebrow">{kicker}</p><h2>{title}</h2>{text && <p className="muted section-copy">{text}</p>}</div>{action}</div>;
}

function ButtonLink({ to, href, children, secondary = false, external = false }) {
  const cls = secondary ? "button button-secondary" : "button";
  return to ? <Link className={cls} to={to}>{children}<ArrowRight size={16}/></Link> :
    <a className={cls} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{children}{external ? <ArrowUpRight size={16}/> : <ArrowRight size={16}/>}</a>;
}

function ProjectCard({ project, index = 0 }) {
  return <motion.article className="project-card" variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: index * .06 }}>
    <Link to={`/projects/${project.slug}`} className={`project-art art-${project.cover || "default"}`}>
      <div className="art-top"><span>{project.eyebrow}</span><span className="art-arrow"><ArrowUpRight size={18}/></span></div>
      <div className="art-center">{project.cover === "plant" ? <span className="plant-orbit">✳</span> : project.cover === "vision" ? <Code2 size={70}/> : project.cover === "lms" ? <Layers3 size={70}/> : project.cover === "travel" ? <Globe size={70}/> : <Sparkles size={70}/>}</div>
      <div className="art-bottom"><span>0{index + 1}</span><span>{project.category}</span></div>
    </Link>
    <div className="project-card-body">
      <div className="project-title-line"><h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3><span className="status-dot">{project.status}</span></div>
      <p>{project.description}</p>
      <div className="tag-row">{project.stack.slice(0, 4).map(s => <span className="tag" key={s}>{s}</span>)}</div>
      <div className="card-links"><Link to={`/projects/${project.slug}`}>Explore project <ArrowUpRight size={15}/></Link>{project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Source code <Github size={14}/></a>}</div>
    </div>
  </motion.article>;
}

function Home() {
  const featured = projects.filter(p => p.featured).slice(0, 4);
  return <main>
   
<section className="hero container">
  <motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}>
    <div className="availability"><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></div>
    <p className="hero-kicker">HELLO, I'M AYUSH RAJAK</p>
    <h1>Building digital<br/><span className="gradient-text">experiences</span> that<br/>make an impact<span className="accent-dot">.</span></h1>
    <p className="hero-description">Full Stack Developer crafting responsive web applications, thoughtful interfaces and practical software solutions.</p>
    <div className="hero-actions"><ButtonLink to="/projects">Explore my work</ButtonLink><ButtonLink to="/contact" secondary>Let's connect</ButtonLink></div>
    <div className="hero-meta"><span><MapPin size={15}/>{profile.location}</span><span><Code2 size={15}/>React · Node · MongoDB</span></div>
  </motion.div>

  <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
    <div className="visual-grid"/>
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/>

    <div className="profile-monogram">
      <img
        src="/ayush-profile.jpeg"
        alt="Ayush Rajak"
        style={{
          width: "103%",
          height: "102%",
          objectFit: "cover",
          objectPosition: "center 25%",
          borderRadius: "inherit"
        }}
      />
    </div>

    <div className="float-card float-code"><Code2 size={16}/><span>Clean code<br/><b>Thoughtful build</b></span></div>
    <div className="float-card float-stack"><span className="mini-dot"/> React · Node · AI</div>
    <div className="visual-caption"><span>DEVELOPER / BUILDER</span><span>INDIA · 2026</span></div>
  </motion.div>
</section>


    <section className="ticker"><div className="ticker-track">{["FULL STACK DEVELOPMENT","REACT & NEXT.JS","API ENGINEERING","MONGODB","PROBLEM SOLVING","AI-POWERED PROJECTS"].concat(["FULL STACK DEVELOPMENT","REACT & NEXT.JS","API ENGINEERING"]).map((t,i)=><span key={i}>{t}<i>✳</i></span>)}</div></section>

    <section className="container section-block">
      <SectionHeading kicker="SELECTED WORK" title="Projects with purpose." text="A selection of applications and experiments built to solve real problems." action={<ButtonLink to="/projects" secondary>All projects</ButtonLink>}/>
      <div className="project-grid">{featured.slice(0,3).map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div>
    </section>

    <section className="container section-block split-feature">
      <div className="split-copy"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curiosity drives<br/><span className="gradient-text">the process.</span></h2><p className="muted">I enjoy working across the stack — from shaping a user interface to designing APIs and connecting data. My focus is on writing maintainable code and building products that feel simple to use.</p><ButtonLink to="/about" secondary>More about me</ButtonLink></div>
      <div className="stat-panel"><div className="stat-cell"><strong>900<span>+</span></strong><small>DSA problems solved*</small></div><div className="stat-cell"><strong>6</strong><small>Core skill groups</small></div><div className="stat-cell"><strong>2025</strong><small>B.Tech graduate</small></div><div className="stat-note">*Combined LeetCode and GeeksforGeeks count stated in my resume.</div></div>
    </section>

    <section className="container section-block">
      <SectionHeading kicker="CONNECT EVERYWHERE" title="All links, one hub." text="Direct access to my developer profiles, social handles, and instant chat." action={<ButtonLink to="/contact" secondary>Open full hub</ButtonLink>}/>
      <div className="social-hub-grid">
        {socialLinks.slice(0, 6).map(item => (
          <a key={item.name} className="social-hub-card" href={item.url} target="_blank" rel="noreferrer">
            <div className="social-hub-top"><span className="tag">{item.badge}</span><ArrowUpRight size={16}/></div>
            <div><h3>{item.name}</h3><p className="muted">{item.handle}</p></div>
          </a>
        ))}
      </div>
    </section>

    <section className="container section-block cta-band"><div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's build something<br/>meaningful together.</h2></div><ButtonLink to="/contact">Start a conversation</ButtonLink><div className="cta-spark">✳</div></section>
  </main>;
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Web Application", "AI / Machine Learning"];
  const shown = projects.filter(p => filter === "All" || p.category === filter);
  return <main className="container page-shell">
    <div className="page-intro"><p className="eyebrow">PORTFOLIO / 01</p><h1>Selected <span className="gradient-text">work.</span></h1><p className="muted">A collection of projects, product experiments and engineering work.</p></div>
    <div className="filter-row">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?"filter active":"filter"}>{f}</button>)}</div>
    <div className="project-grid projects-page-grid">{shown.map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div>
  </main>;
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);
  const [previewOpen, setPreviewOpen] = useState(false);
  if (!project) return <main className="container page-shell"><h1>Project not found.</h1><ButtonLink to="/projects">Back to projects</ButtonLink></main>;
  return <main className="container page-shell">
    <Link to="/projects" className="back-link"><ArrowLeft size={16}/> Back to projects</Link>
    <div className="detail-head"><p className="eyebrow">{project.eyebrow}</p><h1>{project.title}<span className="accent-dot">.</span></h1><p className="detail-description">{project.description}</p>
      <div className="hero-actions">{project.preview && <button className="button" onClick={()=>setPreviewOpen(true)}>Preview on this website <ArrowUpRight size={16}/></button>}<a className="button button-secondary" href={project.repo} target="_blank" rel="noreferrer">View GitHub <Github size={16}/></a>{project.live && <a className="text-link" href={project.live} target="_blank" rel="noreferrer">Open live site <ExternalLink size={15}/></a>}</div>
    </div>
    {project.preview ? <div className="preview-frame"><div className="browser-bar"><span/><span/><span/><small>{project.live}</small><a href={project.live} target="_blank" rel="noreferrer">Open ↗</a></div><iframe title={`${project.title} live preview`} src={project.preview} loading="lazy" allow="clipboard-read; clipboard-write; fullscreen" referrerPolicy="strict-origin-when-cross-origin"/></div> :
      <div className={`detail-art art-${project.cover}`}><span>{project.category}</span><Code2 size={90}/><small>PROJECT OVERVIEW</small></div>}
    <div className="detail-columns"><section><p className="eyebrow">OVERVIEW</p><h2>What I worked on</h2><ul className="check-list">{project.highlights.map(x=><li key={x}>{x}</li>)}</ul></section><section><p className="eyebrow">TECHNOLOGY</p><h2>Built with</h2><div className="tag-row large-tags">{project.stack.map(x=><span className="tag" key={x}>{x}</span>)}</div><div className="detail-links"><a href={project.repo} target="_blank" rel="noreferrer"><Github/> Primary repository <ArrowUpRight/></a>{project.alternateRepo && <a href={project.alternateRepo} target="_blank" rel="noreferrer"><Github/> Alternate repository <ArrowUpRight/></a>}</div></section></div>
    <AnimatePresence>{previewOpen && <motion.div className="preview-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><div className="modal-toolbar"><b>{project.title} · Live preview</b><button className="icon-button" onClick={()=>setPreviewOpen(false)}><X/></button></div><iframe title="Project preview modal" src={project.preview}/></motion.div>}</AnimatePresence>
  </main>;
}

function GitHubOverview() {
  const [data, setData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all([
      fetch("https://api.github.com/users/Ayush-rajak-18").then(r => { if (!r.ok) throw new Error("GitHub profile unavailable"); return r.json(); }),
      fetch("https://api.github.com/users/Ayush-rajak-18/repos?sort=updated&per_page=4").then(r => { if (!r.ok) throw new Error("GitHub repositories unavailable"); return r.json(); })
    ]).then(([user, list]) => {
      if (!alive) return;
      setData(user);
      setRepos(Array.isArray(list) ? list.filter(r => !r.fork).slice(0, 4) : []);
    }).catch(() => { if (alive) setError(true); });
    return () => { alive = false; };
  }, []);
  return <section className="github-live">
    <div className="github-live-head"><div><p className="eyebrow">LIVE PUBLIC DATA</p><h2><Github size={22}/> GitHub activity</h2></div><a href={profile.github} target="_blank" rel="noreferrer" className="text-link">Open profile <ArrowUpRight size={15}/></a></div>
    {data ? <div className="github-stats">
      <div><strong>{data.public_repos}</strong><small>Public repositories</small></div>
      <div><strong>{data.followers}</strong><small>Followers</small></div>
      <div><strong>{data.following}</strong><small>Following</small></div>
      <div><strong>{data.public_gists}</strong><small>Public gists</small></div>
    </div> : <p className="muted github-loading">{error ? "GitHub public API is temporarily unavailable. Use the profile link to view current details." : "Loading public GitHub profile…"}</p>}
    {repos.length > 0 && <div className="repo-list">{repos.map(repo=><a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><span><b>{repo.name}</b><small>{repo.description || "Public repository"}</small></span><span className="repo-meta">{repo.language || "Code"} <ArrowUpRight size={14}/></span></a>)}</div>}
  </section>;
}

function Coding() {
  return <main className="container page-shell">
    <div className="page-intro"><p className="eyebrow">ENGINEERING / 02</p><h1>Code. Learn. <span className="gradient-text">Repeat.</span></h1><p className="muted">Problem solving is part of how I sharpen my engineering fundamentals.</p></div>
    <GitHubOverview/>
    <div className="coding-highlight"><div className="coding-number">900<span>+</span></div><div><p className="eyebrow">COMBINED DSA PROBLEMS</p><h2>Consistency over shortcuts.</h2><p className="muted">Combined LeetCode and GeeksforGeeks total reported in my resume. Live platform-specific counts are intentionally not fabricated.</p></div></div>
    <div className="coding-grid">{codingProfiles.map((p,i)=><article className="coding-card" key={p.name}><div className="coding-icon">{i===0?<Code2/>:<Layers3/>}</div><p className="eyebrow">{p.label}</p><h2>{p.name}</h2><p className="muted">{p.detail}</p><a href={p.url} target="_blank" rel="noreferrer" className="text-link">Open {p.name} <ArrowUpRight size={16}/></a></article>)}</div>
    <div className="notice"><Sparkles size={18}/><p>Connect the exact public profile URLs to display verified live statistics. This page currently shows the resume-confirmed combined total only.</p></div>
  </main>;
}

function About() {
  return <main className="container page-shell">
    <div className="page-intro"><p className="eyebrow">ABOUT / 03</p><h1>Developer by craft.<br/><span className="gradient-text">Curious by nature.</span></h1><p className="muted">{profile.summary}</p></div>
    <section className="about-summary"><div className="about-monogram">AR<span>.</span></div><div><p className="eyebrow">MY APPROACH</p><h2>Build with clarity.<br/>Improve with intent.</h2><p className="muted">I work across frontend and backend development, enjoy collaborative environments and value maintainable solutions. I have also led frontend coordination in a six-member internship team.</p></div></section>
    <section className="section-block"><SectionHeading kicker="CAPABILITIES" title="My toolkit."/><div className="skills-grid">{skills.map(s=><article className="skill-card" key={s.group}><h3>{s.group}</h3><div className="tag-row">{s.items.map(x=><span className="tag" key={x}>{x}</span>)}</div></article>)}</div></section>
    <section className="section-block"><SectionHeading kicker="EXPERIENCE" title="Where I've contributed."/><div className="timeline">{experience.map(e=><article className="timeline-item" key={e.company}><div className="timeline-marker"><BriefcaseBusiness size={18}/></div><div><p className="eyebrow">{e.period}</p><h2>{e.role}</h2><h3>{e.company}</h3><ul className="check-list">{e.points.map(x=><li key={x}>{x}</li>)}</ul></div></article>)}</div></section>
    <section className="section-block"><SectionHeading kicker="EDUCATION" title="Academic foundation."/><div className="info-grid">{education.map(e=><article className="info-card" key={e.institution}><GraduationCap/><p className="eyebrow">{e.period}</p><h3>{e.institution}</h3><p>{e.course}</p><b>{e.detail}</b></article>)}</div></section>
    <section className="section-block"><SectionHeading kicker="CERTIFICATIONS" title="Continuous learning."/><div className="cert-list">{certifications.map(c=><div key={c.name}><Award/><b>{c.name}</b><span>{c.date}</span></div>)}</div></section>
  </main>;
}

function Contact() {
  const [copiedUrl, setCopiedUrl] = useState("");
  const [linkFilter, setLinkFilter] = useState("All");
  const categories = ["All", "Dev", "Social", "Direct"];
  const filteredLinks = socialLinks.filter(item => linkFilter === "All" || item.category === linkFilter);

  const copyLink = async (e, url) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(""), 1800);
    } catch {}
  };

  return <main className="container page-shell contact-page">
    <div className="page-intro"><p className="eyebrow">CONTACT & ALL LINKS / 04</p><h1>Let's make the<br/><span className="gradient-text">next thing happen.</span></h1><p className="muted">Direct contact channels, developer profiles, and social hubs — all in one place.</p></div>
    <div className="contact-grid">
      <a className="contact-card" href={`mailto:${profile.email}`}><Mail/><span className="eyebrow">EMAIL</span><h2>{profile.email}</h2><ArrowUpRight/></a>
      <a className="contact-card" href={`tel:${profile.phone.replaceAll(" ","")}`}><Phone/><span className="eyebrow">PHONE</span><h2>{profile.phone}</h2><ArrowUpRight/></a>
      <a className="contact-card" href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle/><span className="eyebrow">WHATSAPP</span><h2>Quick Chat</h2><ArrowUpRight/></a>
      <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span className="eyebrow">LINKEDIN</span><h2>Ayush Rajak</h2><ArrowUpRight/></a>
    </div>

    <section className="section-block all-links-hub">
      <SectionHeading kicker="SOCIAL & DEV HUB" title="All verified links." text="Filter by category or copy any link directly." />
      <div className="filter-row">{categories.map(c => <button key={c} onClick={() => setLinkFilter(c)} className={linkFilter === c ? "filter active" : "filter"}>{c}</button>)}</div>
      <div className="social-hub-grid">
        {filteredLinks.map(item => (
          <a key={item.name} className="social-hub-card" href={item.url} target="_blank" rel="noreferrer">
            <div className="social-hub-top">
              <span className="tag">{item.badge}</span>
              <button type="button" className="icon-button copy-pill" onClick={(e) => copyLink(e, item.url)} title="Copy URL">
                {copiedUrl === item.url ? <Check size={14}/> : <Copy size={14}/>}
              </button>
            </div>
            <div>
              <h3>{item.name} <ArrowUpRight size={15}/></h3>
              <p className="muted">{item.handle}</p>
            </div>
          </a>
        ))}
      </div>
    </section>

    <div className="contact-bottom"><div><p className="eyebrow">BASED IN</p><h3><MapPin size={18}/> {profile.location}</h3></div><a href={profile.linktree} target="_blank" rel="noreferrer" className="text-link"><Globe size={17}/> Official Linktree (@AyushRajak5) <ArrowUpRight size={16}/></a></div>
  </main>;
}

function Tea() {
  const [copied,setCopied]=useState(false);
  const copy = async () => { await navigator.clipboard.writeText("Thanks for supporting my work!"); setCopied(true); setTimeout(()=>setCopied(false),1800); };
  return <main className="container page-shell tea-page">
    <div className="tea-card"><div className="tea-glow"/><div className="tea-cup"><Coffee size={58}/></div><p className="eyebrow">A SMALL THANK YOU</p><h1>Tea for <span className="gradient-text">me.</span></h1><p className="tea-text">If something I built helped you, inspired you, or made your day a little easier, you can support my work with a cup of tea. Every bit of encouragement means a lot.</p><div className="tea-divider"/><div className="tea-payment"><span className="eyebrow">SUPPORT THE WORK</span><p>UPI payment details are not published in this portfolio yet. I won't show a made-up payment address or send payments to an unverified account.</p><a className="button" href={`mailto:${profile.email}?subject=Tea%20for%20Ayush`}>Send a tea note <Mail size={16}/></a></div><button className="copy-note" onClick={copy}>{copied ? "Message copied ✓" : "Copy a thank-you message"}</button></div>
  </main>;
}

export default function App() {
  const [theme,setTheme]=useState(()=>localStorage.getItem("ayush-theme") || "dark");
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("ayush-theme",theme);},[theme]);
  return <div className="app-shell"><ScrollTop/><Header theme={theme} setTheme={setTheme}/><AnimatePresence mode="wait"><Routes>
    <Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="/coding" element={<Coding/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/tea" element={<Tea/>}/><Route path="*" element={<main className="container page-shell"><h1>Page not found.</h1><ButtonLink to="/">Back home</ButtonLink></main>}/>
  </Routes></AnimatePresence><Footer/></div>;
}
