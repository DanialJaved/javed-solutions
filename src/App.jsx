import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const email = 'hello.javedsolutions@outlook.com';
const briefHref = `mailto:${email}?subject=${encodeURIComponent('Javed Solutions project brief')}&body=${encodeURIComponent('What are you building?\n\nWhat do you already have — sketch, CAD or prototype?\n\nWhat deliverable do you need?\n\nWhen do you need it?')}`;
const packageHref = (name, price) => `mailto:${email}?subject=${encodeURIComponent(`Javed Solutions — ${name} package`)}&body=${encodeURIComponent(`Package: ${name} (from ${price} + taxes)\n\nWhat are you building?\n\nWhat do you already have — sketch, CAD or prototype?\n\nWhat deliverable do you need?\n\nWhen do you need it?`)}`;

const capabilities = [
  {
    id: 'design',
    number: '01',
    title: 'Mechanical design',
    headline: 'From a rough idea to a defined machine.',
    body: 'Parts, assemblies, mechanisms and fixtures designed around function, assembly and manufacture — not just appearance in CAD.',
    image: 'images/axiom-6.webp',
    alt: 'AXIOM-6 six-axis robotic arm CAD model',
    meta: 'SolidWorks · Creo · Siemens NX',
  },
  {
    id: 'simulation',
    number: '02',
    title: 'Simulation',
    headline: 'See the failure before metal does.',
    body: 'FEA, CFD and motion studies that answer a specific design question, with assumptions and limits stated plainly.',
    image: 'images/turbine-cfd.webp',
    alt: 'Complex turbine CFD simulation with streamlines and thermal fields',
    meta: 'ANSYS · Abaqus · MATLAB',
  },
  {
    id: 'thermal',
    number: '03',
    title: 'Thermal engineering',
    headline: 'Heat has to go somewhere.',
    body: 'Cooling paths, airflow and heat-transfer checks for hardware where temperature decides whether the product works.',
    image: 'images/jet-engine.jpg',
    alt: 'Close-up of turbofan engine blades',
    meta: 'CFD · Heat transfer · Cooling systems',
  },
  {
    id: 'manufacturing',
    number: '04',
    title: 'Manufacturing package',
    headline: 'Files a workshop can build from.',
    body: 'Dimensioned drawings, BOMs, STEP files and supplier-ready documentation, checked against the agreed brief.',
    image: 'images/turbine-rotor.webp',
    alt: 'Industrial turbine rotor prepared in a workshop',
    meta: 'Drawings · BOM · STEP · PDF',
  },
  {
    id: 'printing',
    number: '05',
    title: 'Prototyping & 3D printing',
    headline: 'Hold it before you commit to it.',
    body: 'Print-ready parts, fit checks, fixtures and iteration support — designed for the printer, material and tolerances you actually have.',
    image: 'images/printing-closeup.jpg',
    alt: '3D printer extruder building a prototype part layer by layer',
    meta: 'FDM · Fit checks · Fixtures · Iteration',
  },
  {
    id: 'modelling',
    number: '06',
    title: 'Modelling, AI & dashboards',
    headline: 'The machine, understood as a system.',
    body: 'Dynamic models, control logic, Python analysis, AI-accelerated workflows and human-machine interfaces that turn test data and machine behaviour into decisions.',
    image: 'images/control-dashboard.jpg',
    alt: 'Engineer monitoring industrial systems across control dashboards',
    meta: 'Simulink · Simscape · Python · AI workflows · HMI',
  },
];

const packages = [
  {
    name: 'Design review',
    price: '€290',
    time: '3–5 business days',
    summary: 'An honest engineering check of a concept, sketch or existing CAD model before you spend more.',
    items: ['Technical and manufacturability risks', 'Material and process recommendations', 'Next-step plan with estimated scope', '45-minute review call'],
  },
  {
    name: 'Prototype-ready CAD',
    price: '€590',
    time: '7–10 business days',
    summary: 'A part, mechanism, fixture or small assembly turned into a buildable design package.',
    items: ['Editable 3D parts and assembly', 'Manufacturing drawings', 'Bill of materials', 'STEP and PDF supplier files'],
  },
  {
    name: 'FEA / CFD sprint',
    price: '€790',
    time: '5–10 business days',
    summary: 'Evidence for one important design decision, before prototyping or manufacture.',
    items: ['Agreed load or flow cases', 'FEA, CFD or motion study', 'Assumptions and limits in writing', 'Short report and review call'],
  },
];

const process = [
  ['Brief', 'A sketch, CAD file, photo or short description. NDA first if the work is confidential.'],
  ['Fixed scope', 'Deliverables, exclusions, deadline and price agreed before engineering starts.'],
  ['Engineering', 'One accountable lead. Experienced specialists join only where their expertise is needed.'],
  ['Check', 'Models, drawings and analysis checked against the brief. Trade-offs written down.'],
  ['Delivery', 'Editable files, drawings, BOM and report. The design and documentation are yours.'],
];

const gaps = [
  {
    title: 'No CAD yet',
    body: 'The idea can be discussed, but not prototyped.',
    image: 'images/concept-sketch.jpg',
    alt: 'Engineer sketching a mechanical concept in a notebook',
  },
  {
    title: 'CAD, no drawings',
    body: 'The model exists. Manufacturing still needs dimensions and a BOM.',
    image: 'images/axiom-6.webp',
    alt: 'Six-axis robotic arm CAD model',
    blend: true,
  },
  {
    title: 'Prototype, no proof',
    body: 'It worked once. Loads, heat and failure modes remain unknown.',
    image: 'images/prototype-print.jpg',
    alt: 'Freshly 3D-printed prototype parts beside a printer',
  },
  {
    title: 'Team at capacity',
    body: 'The work is clear. Nobody has spare engineering hours.',
    image: 'images/industrial.jpg',
    alt: 'Engineer working with industrial machinery',
  },
];

/* One interaction model everywhere: content reveals itself as you scroll.
   No auto-advance timers, no hover/tap expanding panels. */
function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const navItems = [
  ['capabilities', 'Capabilities'],
  ['packages', 'Packages'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

function Header({ route }) {
  return (
    <header className="site-header">
      <a className="brand" href="#/" aria-label="Javed Solutions home">
        <img src="brand/javed-solutions.svg" alt="Javed Solutions" />
      </a>
      <nav aria-label="Main navigation">
        {navItems.map(([id, label]) => (
          <a
            key={id}
            href={`#/${id}`}
            className={route === id ? 'active' : ''}
            aria-current={route === id ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href={briefHref}>Send brief</a>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© 2027 Javed Solutions · Espoo, Finland</span>
      <nav aria-label="Footer navigation">
        {navItems.map(([id, label]) => (
          <a key={id} href={`#/${id}`}>{label}</a>
        ))}
      </nav>
      <a href={`mailto:${email}`}>{email}</a>
    </footer>
  );
}

function PageIntro({ kicker, title, intro }) {
  return (
    <div className="page-intro">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="kicker">{kicker}</p>
        <h1 className="page-title">{title}</h1>
        {intro && <p className="page-lede">{intro}</p>}
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-copy">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Mechanical engineering studio · Espoo
        </motion.p>
        <h1>
          {['Hardware,', 'engineered', 'to be built.'].map((line, index) => (
            <span className="line-mask" key={line}>
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.12 + index * 0.11, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>
            We turn sketches, concepts and unfinished CAD into prototype-ready design,
            drawings and analysis for hardware startups and small engineering companies.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href={briefHref}>Start a project <span>↗</span></a>
            <a className="text-link" href="#/packages">See fixed-scope packages</a>
          </div>
        </motion.div>
      </div>

      <motion.figure
        className="hero-object"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.05, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src="images/axiom-6.webp" alt="AXIOM-6 six-axis robotic arm designed in CAD" />
        <figcaption>
          <span>AXIOM-6</span>
          <span>Six-axis robot · CAD · Dynamics · FEA screening</span>
        </figcaption>
      </motion.figure>

      <div className="hero-meta">
        <span>Fixed scope</span>
        <span>One accountable lead</span>
        <span>Experienced specialist network</span>
        <span>NDA available</span>
      </div>
    </section>
  );
}

function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 42%'] });
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="manifesto" ref={ref}>
      <Reveal>
        <p className="kicker">The gap we fill</p>
        <h2>
          Most hardware does not fail because the idea is weak.
          <span> It fails between the sketch, the model and the workshop.</span>
        </h2>
      </Reveal>
      <div className="manifesto-line"><motion.span style={{ width }} /></div>
      <div className="gap-grid">
        {gaps.map((item, index) => (
          <Reveal key={item.title} className="reveal-cell" delay={index * 0.08}>
            <article className="gap-card">
              <div className={item.blend ? 'card-image blend-image' : 'card-image'}>
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <div className="gap-card-copy">
                <small>0{index + 1}</small>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CapabilitiesTeaser() {
  return (
    <section className="teaser cap-teaser">
      <div className="section-heading">
        <Reveal>
          <p className="kicker">Capabilities</p>
          <h2>One studio.<br />Six ways in.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>Start with the problem you have today. Add specialists only when the work earns them.</p>
          <a className="text-link section-link" href="#/capabilities">Explore capabilities</a>
        </Reveal>
      </div>
      <div className="cap-teaser-grid">
        {capabilities.map((item, index) => (
          <Reveal key={item.id} className="reveal-cell" delay={(index % 3) * 0.08}>
            <article className="cap-teaser-card">
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.headline}</p>
              <small>{item.meta}</small>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PackagesTeaser() {
  return (
    <section className="teaser package-teaser">
      <div className="section-heading">
        <Reveal>
          <p className="kicker">Fixed-scope packages</p>
          <h2>Know the price<br />before we begin.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>Starting prices, fixed in the quote. No open-ended hours. No surprise scope.</p>
          <a className="text-link section-link" href="#/packages">See packages in detail</a>
        </Reveal>
      </div>
      <div className="package-teaser-grid">
        {packages.map((item, index) => (
          <Reveal key={item.name} className="reveal-cell" delay={index * 0.08}>
            <article className="package-teaser-card">
              <span className="package-index">0{index + 1}</span>
              <h3>{item.name}</h3>
              <p className="teaser-price">from {item.price} <small>+ taxes</small></p>
              <p className="teaser-time">{item.time}</p>
              <p>{item.summary}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeCta() {
  return (
    <section className="home-cta">
      <Reveal>
        <p className="kicker">Start here</p>
        <h2>Have a design that needs to become buildable?</h2>
        <p>Send a sketch, CAD file or short description. You will get a fixed-scope quote — or an honest answer if another route fits better.</p>
        <div className="closing-actions">
          <a className="button button-light" href={briefHref}>Send brief <span>↗</span></a>
          <a className="closing-email" href={`mailto:${email}`}>{email}</a>
        </div>
      </Reveal>
    </section>
  );
}

function CapabilitiesPage() {
  return (
    <div className="page">
      <PageIntro
        kicker="Capabilities"
        title={<>One studio.<br />Six ways in.</>}
        intro="Start with the problem you have today. Add specialists only when the work earns them."
      />
      <section className="capabilities page-section">
        <div className="cap-grid">
          {capabilities.map((item, index) => (
            <Reveal key={item.id} className="reveal-cell" delay={(index % 3) * 0.08}>
              <article className="cap-card">
                <div className={item.id === 'design' ? 'card-image blend-image' : 'card-image'}>
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="cap-card-copy">
                  <p className="cap-card-meta"><span>{item.number}</span>{item.meta}</p>
                  <h2>{item.title}</h2>
                  <h3>{item.headline}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="page-next">
            <p>Not sure which one fits your problem?</p>
            <a className="button button-dark" href={briefHref}>Send brief <span>↗</span></a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function Process() {
  return (
    <section className="process">
      <div className="process-intro">
        <Reveal>
          <p className="kicker">How we work</p>
          <h2>One accountable lead.<br />No handoff fog.</h2>
          <p>Specialists can contribute behind the scenes. Responsibility never becomes vague.</p>
        </Reveal>
      </div>
      <div className="process-steps">
        {process.map(([title, body], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <article>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PackagesPage() {
  return (
    <div className="page">
      <PageIntro
        kicker="Fixed-scope packages"
        title={<>Know the price<br />before we begin.</>}
        intro="Starting prices, fixed in the quote. No open-ended hours. No surprise scope."
      />
      <section className="packages page-section">
        <div className="package-grid">
          {packages.map((item, index) => (
            <Reveal key={item.name} className="reveal-cell" delay={index * 0.08}>
              <article className="package-card">
                <span className="package-index">0{index + 1}</span>
                <h2>{item.name}</h2>
                <p className="package-card-price">from {item.price} <small>+ taxes</small></p>
                <p className="teaser-time">{item.time}</p>
                <p className="package-card-summary">{item.summary}</p>
                <ul>{item.items.map((line) => <li key={line}>{line}</li>)}</ul>
                <a className="package-cta" href={packageHref(item.name, item.price)}>Request this package ↗</a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="fineprint">Package prices are the amount Javed Solutions receives before applicable taxes are added. Final scope and tax treatment are fixed in the quote before work starts.</p>
        </Reveal>
      </section>
      <Process />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page">
      <section className="about">
        <div className="about-image lead-photo">
          <img src="images/danial-javed.webp" alt="Danial Javed, lead engineer at Javed Solutions" />
          <span className="lead-caption"><strong>Danial Javed</strong><em>Lead engineer · Espoo, Finland</em></span>
        </div>
        <div className="about-copy">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="kicker">About</p>
            <h1 className="about-title">A small studio with an industrial memory.</h1>
            <p>
              Javed Solutions is led by Danial Javed, a mechanical engineer with three years in
              manufacturing and pipeline operations before moving into advanced thermal-systems
              and mechatronics work in Finland. You deal with Danial directly — he scopes the
              work, leads the engineering and answers for the delivery.
            </p>
            <p>
              Behind the studio is a specialist network of engineers — most have completed their
              master’s degrees, several work in industry, some are pursuing PhDs, and others are
              experienced design freelancers. They join a project only when their expertise is
              genuinely needed, under one accountable lead.
            </p>
          </motion.div>
          <Reveal>
            <div className="team-map">
              <p className="team-map-title">One lead in Espoo. Specialists across eight countries.</p>
              <div className="map-wrap">
                <img src="images/world-map.png" alt="World map showing the Javed Solutions specialist network" loading="lazy" />
                {[
                  ['Ireland', '48.6%', '17.5%'],
                  ['UK', '49.8%', '17%'],
                  ['Finland', '53.8%', '13%'],
                  ['Germany', '51.7%', '19%'],
                  ['Italy', '52.8%', '24%'],
                  ['Pakistan', '65.5%', '31%'],
                  ['China', '74%', '29%'],
                  ['South Korea', '81.5%', '29.5%'],
                ].map(([name, left, top]) => (
                  <span key={name} className="map-pin" style={{ left, top }} title={name}><i />{name}</span>
                ))}
              </div>
              <p className="team-map-note">Finland · Germany · Italy · Ireland · UK · Pakistan · China · South Korea — brought in by specialism, introduced before any confidential work begins.</p>
            </div>
            <dl>
              <div><dt>Based</dt><dd>Espoo, Finland</dd></div>
              <div><dt>Network</dt><dd>Industry engineers, doctoral researchers and experienced design freelancers across design, product development, energy and simulation</dd></div>
            </dl>
            <div className="expert-interest" aria-disabled="true">
              <div>
                <p className="expert-kicker">For specialists</p>
                <h3>Are you an expert who could contribute?</h3>
                <p>We welcome specialists from across engineering, AI, design and product development — if you believe you are a strong fit for the team, expressions of interest will open here soon.</p>
              </div>
              <button type="button" disabled>Applications opening soon</button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page page-contact">
      <section className="closing">
        <img src="brand/javed-solutions-reverse.svg" alt="Javed Solutions" />
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="kicker kicker-light">Contact</p>
          <h1 className="closing-title">Have a design that needs<br />to become buildable?</h1>
          <p>Send a sketch, CAD file or short description. You will get a fixed-scope quote — or an honest answer if another route fits better.</p>
          <div className="closing-actions">
            <a className="button button-light" href={briefHref}>Send brief <span>↗</span></a>
            <a className="closing-email" href={`mailto:${email}`}>{email}</a>
          </div>
          <ul className="brief-checklist">
            <li>What you are building</li>
            <li>Sketch, CAD or prototype you already have</li>
            <li>Deliverable and deadline</li>
          </ul>
        </motion.div>
        <footer>
          <span>Espoo, Finland</span>
          <span>
            {navItems.map(([id, label], index) => (
              <span key={id}>{index > 0 && ' · '}<a href={`#/${id}`}>{label}</a></span>
            ))}
          </span>
          <span>© 2027 Javed Solutions</span>
        </footer>
      </section>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <CapabilitiesTeaser />
      <PackagesTeaser />
      <HomeCta />
    </>
  );
}

const pageTitles = {
  home: 'Javed Solutions — Hardware, engineered to be built',
  capabilities: 'Capabilities — Javed Solutions',
  packages: 'Packages — Javed Solutions',
  about: 'About — Javed Solutions',
  contact: 'Contact — Javed Solutions',
};

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
  if (['capabilities', 'packages', 'about', 'contact'].includes(raw)) return raw;
  if (raw === 'process') return 'packages';
  if (raw === 'studio') return 'about';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash);

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = pageTitles[route];
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [route]);

  return (
    <>
      <Header route={route} />
      <main key={route}>
        {route === 'home' && <HomePage />}
        {route === 'capabilities' && <CapabilitiesPage />}
        {route === 'packages' && <PackagesPage />}
        {route === 'about' && <AboutPage />}
        {route === 'contact' && <ContactPage />}
      </main>
      {route !== 'contact' && <SiteFooter />}
      {route === 'home' && (
        <a className="mobile-order" href="#/packages">See packages · from €290 + taxes</a>
      )}
    </>
  );
}
