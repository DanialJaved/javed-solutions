import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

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

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Javed Solutions home">
        <img src="brand/javed-solutions.svg" alt="Javed Solutions" />
      </a>
      <nav aria-label="Main navigation">
        <a href="#capabilities">Capabilities</a>
        <a href="#process">Process</a>
        <a href="#packages">Packages</a>
        <a href="#about">Studio</a>
      </nav>
      <a className="header-cta" href={briefHref}>Send a brief</a>
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.06]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.18]);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-grid" aria-hidden="true" />
      <motion.div className="hero-copy" style={{ opacity: copyOpacity }}>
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
            <a className="text-link" href="#packages">See fixed-scope packages</a>
          </div>
        </motion.div>
      </motion.div>

      <motion.figure
        className="hero-object"
        initial={{ opacity: 0, y: 70, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1.15, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: imageY, scale: imageScale }}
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

function GapGallery() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const timer = setInterval(() => setActive((value) => (value + 1) % gaps.length), 3600);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, active]);

  return (
    <div
      className="gap-gallery"
      aria-label="Common engineering gaps"
      onMouseLeave={() => setPaused(false)}
      onBlur={() => setPaused(false)}
    >
      {gaps.map((item, index) => (
        <button
          key={item.title}
          type="button"
          className={active === index ? 'gap-panel active' : 'gap-panel'}
          onMouseEnter={() => { setActive(index); setPaused(true); }}
          onFocus={() => { setActive(index); setPaused(true); }}
          onClick={() => { setActive(index); setPaused(true); }}
          aria-expanded={active === index}
        >
          <img src={item.image} alt={item.alt} />
          <span className="gap-shade" aria-hidden="true" />
          <span className="gap-copy">
            <small>0{index + 1}</small>
            <strong>{item.title}</strong>
            <em>{item.body}</em>
          </span>
        </button>
      ))}
    </div>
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
      <GapGallery />
    </section>
  );
}

function Capabilities() {
  const [active, setActive] = useState(capabilities[0]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const timer = setInterval(() => {
      setActive((value) => capabilities[(capabilities.indexOf(value) + 1) % capabilities.length]);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, active]);

  return (
    <section className="capabilities" id="capabilities">
      <div className="section-heading">
        <Reveal>
          <p className="kicker">Capabilities</p>
          <h2>One studio.<br />Six ways in.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>Start with the problem you have today. Add specialists only when the work earns them.</p>
        </Reveal>
      </div>

      <div className="capability-stage" onMouseLeave={() => setPaused(false)} onBlur={() => setPaused(false)}>
        <div className="capability-list" role="tablist" aria-label="Engineering capabilities">
          {capabilities.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active.id === item.id}
              className={active.id === item.id ? 'active' : ''}
              onClick={() => { setActive(item); setPaused(true); }}
              onMouseEnter={() => { setActive(item); setPaused(true); }}
              onFocus={() => { setActive(item); setPaused(true); }}
            >
              <span>{item.number}</span>
              <strong>{item.title}</strong>
              <i>↗</i>
            </button>
          ))}
        </div>

        <div className="capability-visual">
          <AnimatePresence mode="wait">
            <motion.figure
              key={active.id}
              initial={{ opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={active.image} alt={active.alt} />
            </motion.figure>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              className="capability-copy"
              key={`${active.id}-copy`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>{active.meta}</p>
              <h3>{active.headline}</h3>
              <span>{active.body}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const [open, setOpen] = useState(1);

  return (
    <section className="packages" id="packages">
      <div className="section-heading">
        <Reveal>
          <p className="kicker">Fixed-scope packages</p>
          <h2>Know the price<br />before we begin.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>Starting prices, fixed in the quote. No open-ended hours. No surprise scope.</p>
        </Reveal>
      </div>

      <div className="package-list">
        {packages.map((item, index) => {
          const expanded = open === index;
          return (
            <article className={expanded ? 'package open' : 'package'} key={item.name}>
              <button type="button" onClick={() => setOpen(expanded ? -1 : index)} aria-expanded={expanded}>
                <span className="package-index">0{index + 1}</span>
                <strong>{item.name}</strong>
                <span className="package-time">{item.time}</span>
                <span className="package-price">from {item.price} + taxes</span>
                <i>{expanded ? '−' : '+'}</i>
              </button>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    className="package-detail"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{item.summary}</p>
                    <ul>{item.items.map((line) => <li key={line}>{line}</li>)}</ul>
                    <a className="package-cta" href={packageHref(item.name, item.price)}>Request this package ↗</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
      <p className="fineprint">Package prices are the amount Javed Solutions receives before applicable taxes are added. Final scope and tax treatment are fixed in the quote before work starts.</p>
    </section>
  );
}

function Process() {
  return (
    <section className="process" id="process">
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

function About() {
  return (
    <section className="about" id="about">
      <div className="about-image lead-photo">
        <img src="images/danial-javed.webp" alt="Danial Javed, lead engineer at Javed Solutions" />
        <span className="lead-caption"><strong>Danial Javed</strong><em>Lead engineer · Espoo, Finland</em></span>
      </div>
      <div className="about-copy">
        <Reveal>
          <p className="kicker">The studio</p>
          <h2>A small studio with an industrial memory.</h2>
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
          <div className="team-map">
            <p className="team-map-title">One lead in Espoo. Specialists across eight countries.</p>
            <div className="map-wrap">
              <img src="images/world-map.png" alt="World map showing the Javed Solutions specialist network" />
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
  );
}

function Closing() {
  return (
    <section className="closing">
      <img src="brand/javed-solutions-reverse.svg" alt="Javed Solutions" />
      <Reveal>
        <h2>Have a design that needs<br />to become buildable?</h2>
        <p>Send a sketch, CAD file or short description. You will get a fixed-scope quote — or an honest answer if another route fits better.</p>
        <div className="closing-actions">
          <a className="button button-light" href={briefHref}>Send a brief <span>↗</span></a>
          <a className="closing-email" href={`mailto:${email}`}>{email}</a>
        </div>
        <ul className="brief-checklist">
          <li>What you are building</li>
          <li>Sketch, CAD or prototype you already have</li>
          <li>Deliverable and deadline</li>
        </ul>
      </Reveal>
      <footer>
        <span>Espoo, Finland</span>
        <span><a href={`mailto:${email}`}>{email}</a> · <a href="https://linkedin.com/in/muhammad-danial-javed">LinkedIn</a></span>
        <span>© 2027 Javed Solutions</span>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Capabilities />
        <Packages />
        <Process />
        <About />
        <Closing />
      </main>
      <a className="mobile-order" href="#packages">See packages · from €290 + taxes</a>
    </>
  );
}
