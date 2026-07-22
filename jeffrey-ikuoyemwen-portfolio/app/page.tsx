const links = {
  github: "https://github.com/ohjeffkuston",
  linkedin: "https://www.linkedin.com/in/jeffrey-ikuoyemwen-971630137/",
  medium: "https://medium.com/@ohjeffkuston",
  email: "mailto:ohjeffkuston15@gmail.com",
};

const projects = [
  {
    label: "Cloud platform",
    title: "AWS Cloud & DevOps Capstone",
    copy: "An end-to-end AWS platform project centered on repeatable infrastructure, deployment automation, observability, and operational reliability.",
    tags: ["AWS", "Terraform", "Kubernetes", "CI/CD", "Observability"],
    href: "https://github.com/ohjeffkuston/aws-cloud-devops-capstone-project",
    result: "Infrastructure as a product",
  },
  {
    label: "Engineering practice",
    title: "30-Day DevOps Challenge",
    copy: "A portfolio of hands-on cloud builds spanning data ingestion, event-driven services, monitoring, automation, and production-minded delivery.",
    tags: ["AWS", "Python", "Automation", "Data", "Monitoring"],
    href: "https://github.com/ohjeffkuston/30-DAY-DEVOPS-CHALLENGE",
    result: "Build · measure · improve",
  },
  {
    label: "AI automation",
    title: "AI Agent Workflow Lab",
    copy: "Practical experiments that turn repeatable business processes into agent-assisted workflows using n8n, Claude, Codex, and structured automation.",
    tags: ["AI Agents", "n8n", "Claude", "Codex", "Prototyping"],
    href: links.github,
    result: "From problem to prototype",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Technical product",
    copy: "Connect business goals, user needs, delivery constraints, and measurable outcomes. MBA training meets hands-on engineering context.",
  },
  {
    number: "02",
    title: "AI automation",
    copy: "Prototype agent-assisted workflows with n8n, Claude, and Codex to reduce repetitive work and accelerate decisions.",
  },
  {
    number: "03",
    title: "Cloud platforms",
    copy: "Design reliable AWS environments with Terraform, Kubernetes, Docker, CI/CD, and production observability.",
  },
];

const articles = [
  {
    label: "AI orchestration",
    title: "Three Cloud + AI Operations Projects I Built to Demonstrate Practical AI Orchestration",
    copy: "A practical overview of three cloud and AI operations builds focused on orchestration, approvals, and observable workflows.",
    href: "https://medium.com/@ohjeffkuston/three-cloud-ai-operations-projects-i-built-to-demonstrate-practical-ai-orchestration-e0f52664ce88",
  },
  {
    label: "Cloud guardrails",
    title: "Cloud Drift Guard: An Approval-First Terraform Plan Risk Guardrail",
    copy: "An approval-first guardrail for reviewing Terraform plan risk before infrastructure changes move forward.",
    href: "https://medium.com/@ohjeffkuston/cloud-drift-guard-an-approval-first-terraform-plan-risk-guardrail-c86122886aa8",
  },
  {
    label: "Release operations",
    title: "Deployment Readiness Gate: Turning Fragmented Release Evidence into an Auditable Decision",
    copy: "A structured approach for turning fragmented release evidence into a clear, auditable readiness decision.",
    href: "https://medium.com/@ohjeffkuston/deployment-readiness-gate-turning-fragmented-release-evidence-into-an-auditable-decision-658afe895b32",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Jeffrey Ikuoyemwen home">
          <span className="brand-mark" aria-hidden="true">JI</span>
          <span>Jeffrey Ikuoyemwen</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#writing">Writing</a>
          <a href="#ai-builds">AI Builds</a>
          <a href="#cloud">Cloud Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="availability" href={links.email}><span /> Open to opportunities</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Technical Product <i>•</i> AI Automation <i>•</i> Cloud &amp; DevOps</p>
          <h1>Jeffrey<br />Ikuoyemwen</h1>
          <p className="lede">MBA candidate, cloud engineer, and AI automation builder turning complex systems into reliable products and measurable business outcomes.</p>
          <div className="actions">
            <a className="button primary" href="#work">View projects <span>↗</span></a>
            <a className="button secondary" href={links.email}>Contact Me <span>↗</span></a>
          </div>
          <div className="socials">
            <a href={links.linkedin} target="_blank" rel="noreferrer"><b>in</b> LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer"><b>gh</b> GitHub</a>
            <a href={links.medium} target="_blank" rel="noreferrer"><b>m</b> Medium</a>
          </div>
        </div>

        <div className="system-canvas" aria-label="Cloud, automation, and product systems working together">
          <div className="grid-glow" aria-hidden="true" />
          <div className="status-card"><span>System health</span><strong>Operational</strong><div className="pulse-line" /></div>
          <div className="network" aria-hidden="true">
            <div className="node cloud"><span>☁</span><small>Cloud</small></div>
            <div className="node data"><span>◫</span><small>Data</small></div>
            <div className="node product"><span>◇</span><small>Product</small></div>
            <div className="node k8s"><span>✺</span><small>Kubernetes</small></div>
            <div className="node ai"><span>AI</span><small>Agents</small></div>
            <div className="node deploy"><span>▤</span><small>Delivery</small></div>
          </div>
          <div className="metrics" aria-label="Verified career outcomes">
            <article><strong>25%</strong><span>Lower cloud cost</span></article>
            <article><strong>40%</strong><span>Faster deployments</span></article>
            <article><strong>99.99%</strong><span>Uptime delivered</span></article>
          </div>
        </div>
      </section>

      <section className="section intro" id="about">
        <div>
          <p className="section-kicker">Systems to impact</p>
          <h2>I work where product decisions meet technical reality.</h2>
        </div>
        <p>My background spans AWS cloud engineering, infrastructure automation, reliability, data, and project delivery. Today, I combine that foundation with an MBA and hands-on AI building to shape useful, feasible, and measurable solutions.</p>
      </section>

      <section className="section recruiter-snapshot" aria-label="Recruiter snapshot">
        <div className="snapshot-heading">
          <p className="section-kicker">Recruiter snapshot</p>
          <h2>Technical depth. Business direction. Evidence of impact.</h2>
        </div>
        <div className="snapshot-grid">
          <article><span>Current</span><strong>MBA candidate</strong><p>Wayne State University · Expected 2027</p></article>
          <article><span>Foundation</span><strong>Cloud engineering</strong><p>AWS, infrastructure automation, delivery, and reliability</p></article>
          <article><span>Direction</span><strong>Product + AI</strong><p>Technical product, AI automation, platform, and DevOps roles</p></article>
          <article><span>Location</span><strong>Detroit, Michigan</strong><p>Open to relevant U.S.-based opportunities</p></article>
        </div>
      </section>

      <section className="section capability-grid" aria-label="Core capabilities">
        {capabilities.map((capability) => (
          <article key={capability.number}>
            <span>{capability.number}</span>
            <h3>{capability.title}</h3>
            <p>{capability.copy}</p>
          </article>
        ))}
      </section>

      <section className="section projects" id="work">
        <div className="section-heading">
          <div><p className="section-kicker">Selected work</p><h2>Proof, not buzzwords.</h2></div>
          <a href={links.github} target="_blank" rel="noreferrer">Explore GitHub ↗</a>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.title} id={index === 1 ? "cloud" : index === 2 ? "ai-builds" : undefined}>
              <div className="project-index">0{index + 1}</div>
              <div className="project-body">
                <p className="project-label">{project.label}</p>
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
                <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-result"><span>{project.result}</span><b>↗</b></div>
            </a>
          ))}
        </div>
      </section>

      <section className="section writing" id="writing">
        <div className="section-heading">
          <div><p className="section-kicker">Writing &amp; insights</p><h2>Technical thinking, made clear.</h2></div>
          <a href={links.medium} target="_blank" rel="noreferrer">View all on Medium ↗</a>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <a className="article-card" href={article.href} target="_blank" rel="noreferrer" key={article.title}>
              <p className="article-label">{article.label}</p>
              <h3>{article.title}</h3>
              <p>{article.copy}</p>
              <span>Read article <b aria-hidden="true">↗</b></span>
            </a>
          ))}
        </div>
      </section>

      <section className="section experience">
        <div className="section-heading"><div><p className="section-kicker">Experience</p><h2>Built for reliability.</h2></div></div>
        <div className="timeline">
          <article><span>2025 — Present</span><div><h3>Graduate Student Assistant</h3><p>Wayne State University · Detroit</p></div><p>Operational coordination, research, stakeholder support, and dependable service delivery while completing an MBA.</p></article>
          <article><span>2022 — 2024</span><div><h3>Cloud Engineer</h3><p>Tata Consultancy Services · London</p></div><p>Cloud migration, AWS architecture, Terraform automation, Kubernetes delivery, CI/CD, observability, reliability, and cost optimization.</p></article>
          <article><span>2021 — 2022</span><div><h3>AWS Cloud Support Engineer</h3><p>AWS re/Start · Generation UK&amp;I</p></div><p>Linux, AWS services, Python and Bash automation, containers, Kubernetes, security practices, and infrastructure support.</p></article>
        </div>
      </section>

      <section className="section contact" id="contact">
        <p className="section-kicker">Let&apos;s build what matters</p>
        <h2>Looking for a technical thinker who can connect product, AI, and cloud?</h2>
        <div className="actions"><a className="button primary" href={links.email}>Start a conversation <span>↗</span></a><a className="button secondary" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a></div>
      </section>

      <footer><span>© 2026 Jeffrey Ikuoyemwen</span><span>Detroit, Michigan</span><a href={links.medium} target="_blank" rel="noreferrer">Medium ↗</a><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
