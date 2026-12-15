import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import articleData from './data/articles.json';

const posts = articleData.articles.sort((a, b) => (b.published || '').localeCompare(a.published || ''));
const samplePage = articleData.samplePage;

const media = {
  logo: 'https://roshani.net/wp-content/uploads/2024/07/ROSHANI-TECHNOLOGIES-PVT-LTD-LOGO--1024x382.png',
  hero: 'https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/HOME-PAGE-1.png?resize=1024%2C566&ssl=1',
  bim: 'https://roshani.net/wp-content/uploads/2024/06/NAV-NIRMAN-ARCHITECTURE-1024x558.png',
  nata: 'https://roshani.net/wp-content/uploads/2024/06/NATA-LAKSHAYA-NIRMAN-1024x567.png',
  software: 'https://roshani.net/wp-content/uploads/2024/06/CODE-YODHA-PROGRAMMING-1024x566.png',
  structure: 'https://roshani.net/wp-content/uploads/2024/06/prayojnarthak-nirman-structure-design-1024x567.png',
  product: 'https://roshani.net/wp-content/uploads/2024/06/rachnakar-product-design-1024x565.png',
  franchise: 'https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/franchise.png?resize=1024%2C725&ssl=1',
  director: 'https://roshani.net/wp-content/uploads/2024/07/image-removebg-preview-74.png',
  roshaniParikh: 'https://roshani.net/wp-content/uploads/2024/07/image-removebg-preview-2024-07-24T122958.377.png',
  jagruti: 'https://roshani.net/wp-content/uploads/2024/07/image-removebg-preview-2024-07-24T123048.984.png',
  ujala: 'https://roshani.net/wp-content/uploads/2024/07/image-removebg-preview-2024-07-24T123138.863.png',
  nachiket: '/images/nachiket-shah.png',
  bimStory: 'https://roshani.net/wp-content/uploads/2024/05/instagram-post--scaled.jpg',
  nataStory: 'https://i0.wp.com/roshani.net/wp-content/uploads/2024/07/NATA-2ND-BROCHOURE.png?resize=1024%2C576&ssl=1',
  openingVideo: 'https://www.youtube.com/embed/cXHrqS3XT64?feature=oembed',
};

const navigation = [
  { label: 'About', to: '/about/' },
  { label: 'Services', to: '/services/' },
  {
    label: 'Courses',
    children: [
      { label: 'All courses', to: '/courses/' },
      { label: 'Professional BIM · Nav Nirman', to: '/nav-nirman-professional-bim-course/' },
      { label: 'NATA preparation · Lakshaya Nirman', to: '/lakshaya-nirman-nata-aspirants/' },
    ],
  },
  { label: 'Franchise', to: '/franchise/' },
  { label: 'Stories', to: '/blog/' },
];

const services = [
  {
    number: '01',
    icon: 'software',
    title: 'Software solutions',
    copy: 'Design and engineering tools across CAD, CAM, CAE and BIM, alongside AR, VR, data and creative software.',
    details: 'Software offerings span design and engineering tools including CAD, CAM, CAE and BIM, immersive technologies such as AR and VR, data insights across DA, BI and GIS, graphic design, and interactive software.',
    image: media.software,
  },
  {
    number: '02',
    icon: 'hardware',
    title: 'Hardware compatibility',
    copy: 'Practical hardware solutions configured to work smoothly with the software your team uses.',
    details: 'Hardware solutions are tailored to integrate with purchased software, with the aim of supporting reliable performance and efficiency.',
    image: media.structure,
  },
  {
    number: '03',
    icon: 'people',
    title: 'Skilled manpower',
    copy: 'Experienced teams across CAD, BIM, IoT, data, graphics and entertainment software.',
    details: 'The team’s listed technology expertise includes CAD, CAM, CAE, BIM, AR, VR, IoT, DA, BI, GIS, graphic design, and entertainment software.',
    image: media.product,
  },
  {
    number: '04',
    icon: 'training',
    title: 'Corporate training',
    copy: 'Specialized programs designed to help teams develop skills and adapt to changing technologies.',
    details: 'Specialized corporate training covers a range of technologies and is intended to help teams excel in their roles and adapt to evolving industry trends.',
    image: media.bim,
  },
  {
    number: '05',
    icon: 'architecture',
    title: 'Architecture & consultancy',
    copy: 'Architecture, interior and structural consultancy for considered, functional spaces.',
    details: 'Architecture, interior, and structural consultancy focused on transforming spaces through considered design.',
    image: media.nata,
  },
  {
    number: '06',
    icon: 'product',
    title: 'Product design',
    copy: 'Product design consultancy focused on useful, thoughtful and user-centred outcomes.',
    details: 'Product design consultancy focused on developing innovative, user-centred solutions.',
    image: media.product,
  },
];

const courses = [
  {
    number: '01',
    title: 'Nav Nirman',
    subtitle: 'Professional BIM course',
    description: 'Build practical skills in Building Information Modeling and Autodesk Revit for the AEC industry.',
    image: media.bim,
    to: '/nav-nirman-professional-bim-course/',
    tone: 'sage',
  },
  {
    number: '02',
    title: 'Lakshaya Nirman',
    subtitle: 'NATA aspirants',
    description: 'Prepare for architecture admissions with a focus on drawing, observation, proportion and design aptitude.',
    image: media.nata,
    to: '/lakshaya-nirman-nata-aspirants/',
    tone: 'sand',
  },
];

const courseOutcomes = {
  bim: [
    'Understand how BIM supports planning, design, construction and infrastructure management.',
    'Build practical experience with Autodesk Revit and real BIM case studies.',
    'Explore architecture, structure and MEP workflows through project-based learning.',
    'Learn with expert guidance, mentoring and ongoing doubt-solving support.',
  ],
  nata: [
    'Develop drawing and observation skills.',
    'Build a stronger sense of proportion and aesthetic sensitivity.',
    'Practice critical thinking connected to the study of architecture.',
    'Understand the NATA pathway for admission to B.Arch programs.',
  ],
};

const committee = [
  { name: 'Dipak Shah', role: 'Director', image: media.director },
  { name: 'Roshani Parikh', role: 'Chief Architect', image: media.roshaniParikh },
  { name: 'Jagruti Shah', role: 'Director', image: media.jagruti },
  { name: 'Ujala Shah', role: 'Technical Director', image: media.ujala },
  { name: 'Nachiket Shah', role: 'Chief Executive Officer', image: media.nachiket },
];

const achievements = [
  'Recognized as a best mechanical partner in Hawaii, USA and San Francisco, USA',
  'Technical meet of the Autodesk SAARC region in Singapore',
  'Education and vertical partner events in Las Vegas',
  'Autodesk global ATC meet in Auckland, New Zealand',
  'Education partner recognition in Malaysia and Dubai',
];

const reasonsToChoose = [
  {
    title: 'Experience across disciplines',
    copy: 'Founded in 1988, with work spanning engineering, architecture, product development, manufacturing, design and entertainment.',
  },
  {
    title: 'Training and consulting together',
    copy: 'Professional learning sits alongside technical consulting, helping people and teams put technology into practice.',
  },
  {
    title: 'Technology-focused solutions',
    copy: 'Expertise includes CAD, CAM, CAE, BIM, AR, VR, IoT, data, graphics and creative software.',
  },
  {
    title: 'Built around practical work',
    copy: 'The company focuses on improving productivity and streamlining design, analysis and manufacturing processes.',
  },
];

const testimonials = [
  {
    quote:
      'They have excellent communication skills, adapt their teaching methods to different students’ needs, and inspire a love for learning.',
    name: 'Vishva Patel',
  },
  {
    quote:
      'It is a really nice institute with highly experienced teachers. They connect every design to our day-to-day life so we can understand it better.',
    name: 'Hunaid Dhankot',
  },
  {
    quote:
      'Excellent teaching staff. They go directly to practical concepts and help us understand them thoroughly.',
    name: 'Om K. Patel',
  },
  {
    quote:
      'An elegant combination of knowledgeable, ingenious and diligent faculty, with a friendly environment and flexibility around time and course duration.',
    name: 'Dwij Trivedi',
  },
];

const motionTargets = [
  '.recognition-heading',
  '.about-home-visual',
  '.about-home-content',
  '.impact-card',
  '.service-card',
  '.program-card',
  '.why-intro',
  '.why-item',
  '.team-card',
  '.testimonial-card',
  '.article-card',
  '.featured-article',
  '.page-hero-copy',
  '.about-story-visual',
  '.about-story-copy',
  '.about-value-card',
  '.strength-card',
  '.achievement-grid > *',
  '.franchise-grid > *',
  '.service-detail',
  '.course-outcomes-card',
  '.course-layout > *',
  '.feature-card',
  '.registration-layout > *',
  '.contact-item',
  '.contact-socials',
  '.contact-form-panel',
  '.article-content-layout > *',
  '.generic-copy',
  '.footer-main > *',
].join(',');

function normalizedPath(value = '/') {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    decoded = value;
  }
  const withLeadingSlash = decoded.startsWith('/') ? decoded : `/${decoded}`;
  return withLeadingSlash.replace(/\/{2,}/g, '/').replace(/\/?$/, '/').toLowerCase();
}

function cleanText(value = '') {
  return value
    .replace(/â€™|â€˜/g, "'")
    .replace(/â€œ|â€/g, '"')
    .replace(/â€“|â€”/g, '—')
    .replace(/â€¦/g, '...')
    .replace(/â€¢/g, '•')
    .replace(/Â©/g, '©')
    .replace(/\uFFFD/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/,([A-Za-z0-9])/g, ', $1')
    .trim();
}

function bodyFor(page) {
  if (!page) return '';
  return cleanText(page.body || page.wordpress_content_text || '');
}

function blocksFromText(value) {
  return cleanText(value)
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(
      (line) =>
        line &&
        !/^lorem ipsum/i.test(line) &&
        !/^text for trigger$/i.test(line) &&
        !/^\{.*form_id/i.test(line) &&
        !/^(read more|join now)$/i.test(line),
    )
    .map((line) => {
      const video = line.match(/watch now:\s*(https?:\/\/\S+)/i);
      if (video) return { type: 'video-link', url: video[1] };
      if (/^[•*-]\s+/.test(line)) {
        return { type: 'list', text: line.replace(/^[•*-]\s+/, '') };
      }
      const editorialHeading = /^(why\b|what\b|key benefits\b|from sketch to structure\b|our AEC software portfolio\b|enroll now\b)/i.test(line);
      if (
        line.length < 120 &&
        (line === line.toUpperCase() || editorialHeading)
      ) {
        return { type: 'heading', text: line };
      }
      return { type: 'paragraph', text: line };
    });
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function ButtonLink({ to, children, variant = 'dark', className = '' }) {
  return (
    <Link className={`button button-${variant} ${className}`} to={to}>
      {children}
      <Arrow diagonal />
    </Link>
  );
}

function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function SectionTitle({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-title${light ? ' section-title-light' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();

  const closeNavigation = () => {
    setMenuOpen(false);
    setCoursesOpen(false);
  };

  useEffect(() => {
    setMenuOpen(false);
    setCoursesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen && !coursesOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
        setCoursesOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setCoursesOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, coursesOpen]);

  return (
    <>
      <div className="topline">
        <div className="wrap topline-inner">
          <span>Vadodara, Gujarat</span>
          <span>Learning and consulting since 1988</span>
          <a href="tel:+919408788205">Call us <strong>+91 94087 88205</strong></a>
        </div>
      </div>
      <header className="site-header" ref={headerRef}>
        <div className="wrap header-inner">
          <Link className="brand" to="/" aria-label="Roshani Technologies home" onClick={closeNavigation}>
            <img src={media.logo} alt="Roshani Technologies Pvt. Ltd." width="300" height="112" />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => {
              if (menuOpen) setCoursesOpen(false);
              setMenuOpen(!menuOpen);
            }}
          >
            <span /><span />
          </button>
          <div
            id="primary-navigation"
            className={`header-menu${menuOpen ? ' is-open' : ''}`}
          >
            <nav className="main-nav" aria-label="Main navigation">
              <div className="nav-links">
                {navigation.map((item) => (
                  item.children ? (
                    <div className={`nav-dropdown${coursesOpen ? ' is-open' : ''}`} key={item.label}>
                      <button
                        className={`nav-dropdown-toggle${item.children.some((child) => location.pathname.startsWith(child.to)) ? ' nav-active' : ''}`}
                        type="button"
                        aria-expanded={coursesOpen}
                        aria-haspopup="true"
                        aria-controls="courses-menu"
                        onClick={() => setCoursesOpen((open) => !open)}
                      >
                        {item.label}
                        <span className="nav-caret" aria-hidden="true" />
                      </button>
                      <div className="courses-menu" id="courses-menu" aria-label="Courses">
                        {item.children.map((child) => (
                          <NavLink key={child.to} to={child.to} onClick={closeNavigation}>
                            {child.label}
                            <Arrow diagonal />
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={closeNavigation}
                      className={({ isActive }) => (isActive ? 'nav-active' : '')}
                    >
                      {item.label}
                    </NavLink>
                  )
                ))}
              </div>
            </nav>
            <div className="header-actions">
              <NavLink
                to="/contact/"
                className={({ isActive }) => `header-contact${isActive ? ' nav-active' : ''}`}
                onClick={closeNavigation}
              >
                Contact
              </NavLink>
              <ButtonLink to="/student-registration-form/" variant="accent" className="nav-cta">
                Enquire now
              </ButtonLink>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link to="/">
            <img src={media.logo} alt="Roshani Technologies Pvt. Ltd." width="240" height="90" loading="lazy" />
          </Link>
          <p>Widest reach for a better future in India.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about/">About Roshani</Link>
          <Link to="/services/">Services</Link>
          <Link to="/courses/">All courses</Link>
          <Link to="/nav-nirman-professional-bim-course/">BIM &amp; Revit</Link>
          <Link to="/lakshaya-nirman-nata-aspirants/">NATA preparation</Link>
          <Link to="/blog/">Stories &amp; updates</Link>
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href="tel:+919375805150">+91 93758 05150</a>
          <a href="tel:+919408788205">+91 94087 88205</a>
          <a href="mailto:roshani@roshani.net">roshani@roshani.net</a>
          <p>Technology Park Roshani, near Karelibaug Water Tank, Vadodara, Gujarat 390022</p>
        </div>
        <div className="footer-cta">
          <Eyebrow>Take the next step</Eyebrow>
          <h3>Let's make your next move count.</h3>
          <ButtonLink to="/contact/" variant="paper">Talk to our team</ButtonLink>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Roshani Technologies Pvt. Ltd.</span>
        <div className="social-links">
          <a href="https://www.facebook.com/roshanicomputerservices/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/roshanitechnologiespvt.ltd/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.youtube.com/@ROSHNICOMPUTERSERVICES" target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </div>
    </footer>
  );
}

function MotionEffects() {
  const location = useLocation();

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) return undefined;

    document.documentElement.classList.add('motion-enabled');
    let observer;
    const frameId = requestAnimationFrame(() => {
      const targets = document.querySelectorAll(motionTargets);
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

      targets.forEach((element) => {
        if (element.classList.contains('motion-reveal')) return;
        const siblings = Array.from(element.parentElement.children)
          .filter((sibling) => sibling.matches(motionTargets));
        const staggerIndex = Math.max(siblings.indexOf(element), 0);
        element.style.setProperty('--motion-stagger', `${Math.min(staggerIndex, 4) * 65}ms`);
        element.classList.add('motion-reveal');
        observer.observe(element);
      });
    });

    return () => {
      cancelAnimationFrame(frameId);
      observer?.disconnect();
    };
  }, [location.pathname]);

  return null;
}

function SiteLayout({ children }) {
  return (
    <>
      <MotionEffects />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function HomePage() {
  const latestPosts = posts.slice(0, 3);
  const impactStats = [
    { value: new Date().getFullYear() - 1988, label: 'years of learning and consulting', note: 'Founded in 1988' },
    { value: services.length, label: 'listed service areas', note: 'From software to consultancy' },
    { value: courses.length, label: 'featured learning pathways', note: 'BIM and NATA preparation' },
    { value: committee.length, label: 'management committee members', note: 'Meet the team' },
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Eyebrow>Learning and consulting since 1988 · Vadodara</Eyebrow>
            <h1>Build the skills to shape <em>what’s next.</em></h1>
            <p className="hero-lede">
              Practical training and technology consulting for learners and teams across architecture, engineering and creative technology.
            </p>
            <div className="hero-actions">
              <ButtonLink to="/nav-nirman-professional-bim-course/" variant="accent">Explore our courses</ButtonLink>
              <a className="text-link text-link-light" href="#services">Explore our services <Arrow /></a>
            </div>
            <div className="hero-proof">
              <span className="hero-proof-mark">38</span>
              <span><strong>Years of experience</strong><small>Training · software · consulting</small></span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-frame">
              <img
                src={media.director}
                alt="Dipak Shah, Director at Roshani Technologies"
                width="433"
                height="577"
                fetchPriority="high"
              />
            </div>
            <div className="hero-visual-label">
              <span>Roshani Technologies</span>
              <strong>People. Practice. Possibility.</strong>
            </div>
            <div className="hero-visual-card">
              <span className="hero-visual-card-mark" aria-hidden="true">+</span>
              <span><strong>Skills built around real work</strong><small>BIM · design · technology</small></span>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="recognition-strip" aria-labelledby="recognition-title">
        <div className="wrap">
          <div className="recognition-heading">
            <Eyebrow>Industry recognition &amp; collaboration</Eyebrow>
            <h2 id="recognition-title">Experience built through shared work.</h2>
          </div>
          <div className="recognition-marquee" role="region" aria-label="Company recognition and collaboration">
            <div className="recognition-track">
              <div className="recognition-list">
                {achievements.map((achievement) => (
                  <p className="recognition-item" key={achievement}>
                    <span aria-hidden="true">↗</span>{achievement}
                  </p>
                ))}
              </div>
              <div className="recognition-list" aria-hidden="true">
                {achievements.map((achievement) => (
                  <p className="recognition-item" key={achievement}>
                    <span aria-hidden="true">↗</span>{achievement}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-home section-space" id="about">
        <div className="wrap about-home-grid">
          <div className="about-home-visual">
            <div className="about-home-portrait">
              <img
                src={media.roshaniParikh}
                alt="Roshani Parikh, Chief Architect at Roshani Technologies"
                loading="lazy"
              />
            </div>
            <div className="about-home-portrait-secondary">
              <img
                src={media.jagruti}
                alt="Jagruti Shah, Director at Roshani Technologies"
                loading="lazy"
              />
            </div>
            <div className="about-home-year">
              <span>Founded in</span>
              <strong>1988</strong>
              <small>Vadodara, Gujarat</small>
            </div>
          </div>
          <div className="about-home-content">
            <Eyebrow>About Roshani</Eyebrow>
            <h2>Experience at the intersection of people, technology and design.</h2>
            <p>
              Founded by Dipak Shah in Vadodara in 1988, Roshani Technologies brings together consulting and training
              across engineering, architecture, product development, design, manufacturing and creative disciplines.
            </p>
            <div className="about-home-values">
              <article>
                <span>Our mission</span>
                <p>Enhance productivity and streamline design, analysis and manufacturing through effective IT systems.</p>
              </article>
              <article>
                <span>Our vision</span>
                <p>Drive innovation and excellence in every facet of our service.</p>
              </article>
            </div>
            <ButtonLink to="/about/" variant="dark">Read more about Roshani</ButtonLink>
          </div>
        </div>
      </section>

      <section className="impact-section section-space" id="impact">
        <div className="wrap">
          <div className="impact-heading">
            <SectionTitle
              eyebrow="Our impact"
              title="A foundation built on experience."
              copy="A snapshot of Roshani Technologies’ history, listed services, learning pathways and managing committee."
              light
            />
          </div>
          <div className="impact-grid">
            {impactStats.map((stat) => <ImpactStatCard key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>

      <section className="services-section section-space" id="services">
        <div className="wrap">
          <div className="split-heading">
            <SectionTitle
              eyebrow="Our services"
              title="Technology and expertise for the work ahead."
              copy="From software and hardware to training, skilled teams and design consultancy."
            />
            <Link className="text-link" to="/contact/">Talk to our team <Arrow /></Link>
          </div>
          <div className="services-grid">
            {services.map((service) => <ServiceCard key={service.number} service={service} />)}
          </div>
        </div>
      </section>

      <section className="program-section section-space" id="courses">
        <div className="wrap">
          <div className="split-heading">
            <SectionTitle
              eyebrow="Training and courses"
              title="Choose a path. Build a future."
              copy="Career-oriented learning for architecture, engineering and creative technology."
            />
            <Link className="text-link" to="/student-registration-form/">Ask about a course <Arrow /></Link>
          </div>
          <div className="program-grid">
            {courses.map((course) => <ProgramCard key={course.to} course={course} />)}
          </div>
        </div>
      </section>

      <section className="why-section section-space">
        <div className="wrap why-layout">
          <div className="why-intro">
            <SectionTitle
              eyebrow="Why choose Roshani"
              title="Practical knowledge. Broad technical perspective."
              copy="Professional training and consulting informed by decades of work across technology and design."
              light
            />
            <ButtonLink to="/contact/" variant="paper">Talk to our team</ButtonLink>
          </div>
          <div className="why-list">
            {reasonsToChoose.map((reason, index) => (
              <article className="why-item" key={reason.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{reason.title}</h3><p>{reason.copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section section-space home-team-section" id="team">
        <div className="wrap">
          <div className="split-heading">
            <SectionTitle
              eyebrow="Our team / management"
              title="The people guiding Roshani Technologies."
              copy="Meet the managing committee across learning, architecture and technical practice."
            />
            <Link className="text-link" to="/about/">About the company <Arrow /></Link>
          </div>
          <div className="team-grid team-grid-committee">
            {committee.map((person) => <TeamCard key={person.name} person={person} />)}
          </div>
        </div>
      </section>

      <section className="testimonial-section section-space">
        <div className="wrap">
          <div className="split-heading">
            <SectionTitle
              eyebrow="Student success stories"
              title="Feedback from Roshani learners."
              copy="These testimonials are shared by students about their learning experience."
            />
          </div>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      <section className="stories-section section-space">
        <div className="wrap">
          <div className="split-heading">
            <SectionTitle eyebrow="From the journal" title="Ideas, people and progress." />
            <Link className="text-link" to="/blog/">All stories <Arrow /></Link>
          </div>
          <div className="story-grid">
            {latestPosts.map((post, index) => (
              <ArticleCard key={post.url} post={post} image={index === 0 ? media.bimStory : index === 1 ? media.nataStory : media.hero} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band-inner">
          <div>
            <Eyebrow>Let’s take the next step</Eyebrow>
            <h2>Training, consulting or a new idea—we’re ready to talk.</h2>
            <p>Connect with Roshani Technologies in Vadodara.</p>
          </div>
          <div className="cta-actions">
            <ButtonLink to="/contact/" variant="paper">Contact Roshani</ButtonLink>
            <ButtonLink to="/student-registration-form/" variant="outline-light">Enquire now</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function ImpactStatCard({ value, label, note }) {
  return (
    <article className="impact-card">
      <strong className="impact-number"><ImpactCounter value={value} /></strong>
      <p>{label}</p>
      <span>{note}</span>
    </article>
  );
}

function ImpactCounter({ value }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return undefined;

    let frameId = 0;
    let observer;
    const animate = () => {
      const start = performance.now();
      const update = (now) => {
        const progress = Math.min((now - start) / 1100, 1);
        const eased = 1 - ((1 - progress) ** 3);
        setCount(Math.round(value * eased));
        if (progress < 1) frameId = requestAnimationFrame(update);
      };
      frameId = requestAnimationFrame(update);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return undefined;
    }

    if (!('IntersectionObserver' in window)) {
      animate();
      return () => cancelAnimationFrame(frameId);
    }

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate();
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value]);

  return <span ref={counterRef}>{count.toLocaleString('en-IN')}</span>;
}

function ServiceIcon({ kind }) {
  const commonProps = {
    'aria-hidden': true,
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 1.6,
    viewBox: '0 0 24 24',
  };

  switch (kind) {
    case 'software':
      return <svg {...commonProps}><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18" /></svg>;
    case 'hardware':
      return <svg {...commonProps}><rect x="4" y="4" width="16" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></svg>;
    case 'people':
      return <svg {...commonProps}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1m2-11a3 3 0 1 1 0 6m2 5v-1a5 5 0 0 0-3-4.58" /></svg>;
    case 'training':
      return <svg {...commonProps}><path d="M4 20V5l8-2 8 2v15M8 9h1m6 0h1m-8 4h1m6 0h1m-8 4h8" /></svg>;
    case 'architecture':
      return <svg {...commonProps}><path d="M4 20V8l8-5 8 5v12M8 20v-6h8v6M8 10h.01M16 10h.01" /></svg>;
    case 'product':
      return <svg {...commonProps}><path d="m14 4 6 6-10 10-6 1 1-6L15 5a2 2 0 0 1 3 0zM13 6l5 5" /></svg>;
    default:
      return null;
  }
}

function ServiceCard({ service, learnMoreTo = '/contact/' }) {
  const LearnMoreLink = learnMoreTo.startsWith('#') ? 'a' : Link;
  const learnMoreProps = learnMoreTo.startsWith('#') ? { href: learnMoreTo } : { to: learnMoreTo };

  return (
    <article className="service-card">
      <div className="service-card-heading">
        <span className="service-number">{service.number}</span>
        <span className="service-icon"><ServiceIcon kind={service.icon} /></span>
      </div>
      <div className="service-image">
        <img src={service.image} alt={`${service.title} at Roshani Technologies`} loading="lazy" />
      </div>
      <h3>{service.title}</h3>
      <p>{service.copy}</p>
      <LearnMoreLink className="service-link" {...learnMoreProps}>
        Learn more <Arrow />
      </LearnMoreLink>
    </article>
  );
}

function TeamCard({ person }) {
  return (
    <article className="team-card">
      <div className="team-photo">
        <img
          src={person.image}
          alt={`${person.name}, ${person.role} at Roshani Technologies`}
          loading="lazy"
        />
      </div>
      <h3>{person.name}</h3>
      <p>{person.role}</p>
    </article>
  );
}

function TestimonialCarousel({ items }) {
  const railRef = useRef(null);

  const move = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    rail.scrollBy({ left: direction * rail.clientWidth, behavior });
  };

  return (
    <div className="testimonial-carousel">
      <div className="testimonial-controls">
        <button type="button" aria-label="Previous testimonials" onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Next testimonials" onClick={() => move(1)}>→</button>
      </div>
      <div className="testimonial-rail" ref={railRef} aria-label="Student testimonials">
        {items.map((item) => (
          <blockquote className="testimonial-card" key={item.name}>
            <p>“{item.quote}”</p>
            <cite>{item.name}</cite>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

function ProgramCard({ course }) {
  const { number, title, subtitle, description, image, to, tone } = course;

  return (
    <article className={`program-card program-${tone}`}>
      <div className="program-image">
        <img src={image} alt={`${title} course artwork`} loading="lazy" />
        <span className="program-index">{number}</span>
      </div>
      <div className="program-copy">
        <p className="program-kicker">{subtitle}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <Link className="program-link" to={to}>Course details <Arrow /></Link>
      </div>
    </article>
  );
}

function articleCategory(post) {
  const search = `${post.title || ''} ${post.path || ''} ${post.excerpt || ''}`.toLowerCase();
  if (/\b(bim|revit)\b/.test(search)) return 'BIM & Revit';
  if (/\b(nata|architecture|b\.arch)\b/.test(search)) return 'Architecture';
  if (/\b(institute|manjalpur|opening|welcome)\b/.test(search)) return 'Company updates';
  return 'Learning & design';
}

function articleCategorySlug(post) {
  return articleCategory(post)
    .toLowerCase()
    .replace(/\s*&\s*/g, '-')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function FeaturedArticleCard({ post }) {
  const title = cleanText(post.title.replace(/ - ROSHANI TECHNOLOGIES PVT LTD$/i, ''));
  const summary = cleanText(post.excerpt || bodyFor(post)).replace(/\s+/g, ' ').slice(0, 260).trim();

  return (
    <article className="featured-article">
      <Link to={post.path} className="featured-article-image" aria-label={`Read ${title}`}>
        <img src={post.image || media.bimStory} alt="" fetchPriority="high" />
      </Link>
      <div className="featured-article-copy">
        <span className="article-category">{articleCategory(post)}</span>
        <p className="article-date">{formatDate(post.published)}</p>
        <h3><Link to={post.path}>{title}</Link></h3>
        <p className="article-summary">{summary}{summary.length >= 260 ? '…' : ''}</p>
        <Link className="text-link" to={post.path}>Read the featured story <Arrow /></Link>
      </div>
    </article>
  );
}

function ArticleCard({ post, image }) {
  const title = cleanText(post.title.replace(/ - ROSHANI TECHNOLOGIES PVT LTD$/i, ''));
  const summary = cleanText(post.excerpt || bodyFor(post)).replace(/\s+/g, ' ').slice(0, 148).trim();
  return (
    <article className="article-card">
      <Link to={post.path} className="article-card-image" aria-label={`Read ${title}`}>
        <img src={post.image || image} alt="" loading="lazy" />
        <span className="article-category">{articleCategory(post)}</span>
        <span className="article-arrow"><Arrow diagonal /></span>
      </Link>
      <p className="article-date">{formatDate(post.published)}</p>
      <h3><Link to={post.path}>{title}</Link></h3>
      <p className="article-summary">{summary}{summary.length >= 148 ? '…' : ''}</p>
      <Link className="text-link" to={post.path}>Read story <Arrow /></Link>
    </article>
  );
}

function formatDate(value) {
  if (!value) return 'Roshani journal';
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return 'Roshani journal';
  return new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
}

function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = '',
  ctaTo,
  ctaLabel,
  secondaryTo,
  secondaryLabel,
}) {
  return (
    <section className="page-hero">
      <div className={`wrap page-hero-grid${image ? '' : ' page-hero-no-image'}`}>
        <div className="page-hero-copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
          {(ctaTo && ctaLabel) && (
            <div className="page-hero-actions">
              <ButtonLink to={ctaTo} variant="accent">{ctaLabel}</ButtonLink>
              {(secondaryTo && secondaryLabel) && (
                <Link className="text-link text-link-light" to={secondaryTo}>{secondaryLabel} <Arrow /></Link>
              )}
            </div>
          )}
        </div>
        {image && (
          <div className="page-hero-image">
            <img src={image} alt={imageAlt} fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story · Since 1988"
        title="Widest reach for a better future in India."
        lead="A Vadodara-based team bringing together consulting, training and practical technology expertise."
        image={media.director}
        imageAlt="Dipak Shah, Director of Roshani Technologies"
        ctaTo="/contact/"
        ctaLabel="Talk to our team"
        secondaryTo="/services/"
        secondaryLabel="Explore services"
      />
      <section className="section-space">
        <div className="wrap about-story-grid">
          <div className="about-story-visual">
            <Eyebrow>Built on experience</Eyebrow>
            <div className="about-story-photo">
              <img src={media.roshaniParikh} alt="Roshani Parikh, Chief Architect at Roshani Technologies" loading="lazy" />
            </div>
            <span>Vadodara · Founded in 1988</span>
          </div>
          <div className="about-story-copy">
            <h2>From a local vision to a wide range of expertise.</h2>
            <p>
              Roshani Technologies was founded in 1988 by Mr. Dipak Shah. The company provides consulting and training
              across engineering, procurement and construction project management, business processes, architecture,
              product development and design.
            </p>
            <p>
              Its work spans government and manufacturing, graphic design and entertainment. Roshani Technologies
              focuses on improving productivity and streamlining design, analysis and manufacturing through effective
              IT systems, combining technical expertise with financial and operational competitiveness.
            </p>
          </div>
        </div>
      </section>
      <section className="about-values-section section-space">
        <div className="wrap">
          <SectionTitle eyebrow="Mission & vision" title="Technology that helps people move forward." />
          <div className="about-values-grid">
            <article className="about-value-card">
              <span>Our mission</span>
              <p>Enhance productivity and streamline design, analysis and manufacturing through effective IT systems.</p>
            </article>
            <article className="about-value-card">
              <span>Our vision</span>
              <p>Drive innovation and excellence in every facet of our service.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="achievement-section section-space">
        <div className="wrap achievement-grid">
          <SectionTitle eyebrow="Across years and borders" title="A track record shaped by collaboration." light />
          <ul className="achievement-list">
            {achievements.map((achievement) => <li key={achievement}>{achievement}<Arrow diagonal /></li>)}
          </ul>
        </div>
      </section>
      <section className="about-strengths section-space">
        <div className="wrap">
          <SectionTitle eyebrow="Company strengths" title="Experience shaped by people and practice." />
          <div className="strength-grid">
            {reasonsToChoose.map((reason, index) => (
              <article className="strength-card" key={reason.title}>
                <span>0{index + 1}</span>
                <h3>{reason.title}</h3>
                <p>{reason.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="team-section section-space">
        <div className="wrap">
          <SectionTitle eyebrow="Managing committee" title="People with a shared point of view." />
          <div className="team-grid team-grid-committee">
            {committee.map((person) => <TeamCard key={person.name} person={person} />)}
          </div>
        </div>
      </section>
      <section className="testimonial-section section-space">
        <div className="wrap">
          <SectionTitle eyebrow="Student feedback" title="A good learning environment makes all the difference." />
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <blockquote className="testimonial-card" key={item.name}>
                <p>“{item.quote}”</p><cite>{item.name}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FranchisePage() {
  const benefits = [
    'Training in engineering, design, architecture, IoT, accounting and management.',
    'Programs aimed at the needs of traditional industries and emerging businesses.',
    'Trained faculty and management support provided.',
    'Courses curated in partnership with industry and skill-sector councils.',
  ];
  return (
    <>
      <PageHero
        eyebrow="Grow with us"
        title="Bring practical learning closer to more people."
        lead="Partner with the Roshani Technologies training arm to serve learners and employers in your region."
        image={media.franchise}
        imageAlt="Franchise opportunity at Roshani Technologies"
        ctaTo="/contact/"
        ctaLabel="Discuss a partnership"
        secondaryTo="/services/"
        secondaryLabel="Explore our services"
      />
      <section className="section-space">
        <div className="wrap franchise-grid">
          <div>
            <Eyebrow>Franchise opportunity</Eyebrow>
            <h2>Build a learning centre with industry at its heart.</h2>
            <p>
              Roshani Technologies offers training across technical and professional disciplines, with a focus on
              meeting the skill requirements of both established industries and emerging businesses.
            </p>
            <ButtonLink to="/contact/" variant="dark">Discuss a partnership</ButtonLink>
          </div>
          <ul className="check-list">
            {benefits.map((benefit) => <li key={benefit}><span>+</span>{benefit}</li>)}
          </ul>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap cta-band-inner">
          <div><Eyebrow>Let's work together</Eyebrow><h2>Tell us where you want to take learning.</h2></div>
          <ButtonLink to="/contact/" variant="paper">Enquire about a franchise</ButtonLink>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services · Technology & consulting"
        title="Practical technology and expertise for the work ahead."
        lead="Explore Roshani Technologies’ existing services across software, hardware, skilled teams, training, architecture and product design."
        image={media.software}
        imageAlt="Software and technology training at Roshani Technologies"
        ctaTo="/contact/"
        ctaLabel="Enquire about services"
        secondaryTo="/courses/"
        secondaryLabel="Explore courses"
      />
      <section className="section-space service-overview">
        <div className="wrap">
          <div className="split-heading">
            <SectionTitle
              eyebrow="Service categories"
              title="One team across a broad range of disciplines."
              copy="Browse the service areas already offered by Roshani Technologies."
            />
            <Link className="text-link" to="/contact/">Talk to our team <Arrow /></Link>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.number} service={service} learnMoreTo={`#service-${service.number}`} />
            ))}
          </div>
        </div>
      </section>
      <section className="service-details-section">
        {services.map((service, index) => (
          <article className={`service-detail${index % 2 ? ' service-detail-reverse' : ''}`} key={service.number} id={`service-${service.number}`}>
            <div className="service-detail-image">
              <img src={service.image} alt={`${service.title} services at Roshani Technologies`} loading="lazy" />
            </div>
            <div className="service-detail-copy">
              <Eyebrow>Service {service.number}</Eyebrow>
              <h2>{service.title}</h2>
              <p>{service.details}</p>
              <Link className="text-link" to="/contact/">Enquire about {service.title.toLowerCase()} <Arrow /></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="cta-band">
        <div className="wrap cta-band-inner">
          <div>
            <Eyebrow>Need a solution?</Eyebrow>
            <h2>Tell us what your team is working toward.</h2>
            <p>Connect with Roshani Technologies to discuss services and consulting.</p>
          </div>
          <ButtonLink to="/contact/" variant="paper">Enquire about services</ButtonLink>
        </div>
      </section>
    </>
  );
}

function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Training & courses"
        title="Choose a path. Build a future."
        lead="Career-oriented learning for architecture, engineering and creative technology."
        image={media.bim}
        imageAlt="BIM training course at Roshani Technologies"
        ctaTo="/student-registration-form/"
        ctaLabel="Enquire about a course"
        secondaryTo="/contact/"
        secondaryLabel="Contact our team"
      />
      <section className="section-space courses-overview">
        <div className="wrap">
          <SectionTitle eyebrow="Current learning pathways" title="Explore the courses offered by Roshani." />
          <div className="course-catalog-grid">
            {courses.map((course) => <ProgramCard key={course.to} course={course} />)}
          </div>
        </div>
      </section>
      <section className="course-outcomes-section section-space">
        <div className="wrap">
          <SectionTitle eyebrow="Learning outcomes" title="A closer look at each course." />
          <div className="course-outcomes-grid">
            {courses.map((course, index) => {
              const outcomes = courseOutcomes[index === 0 ? 'bim' : 'nata'];
              return (
                <article className="course-outcomes-card" key={course.to}>
                  <div className="course-outcomes-image">
                    <img src={course.image} alt={`${course.title} course`} loading="lazy" />
                  </div>
                  <div className="course-outcomes-copy">
                    <Eyebrow>{course.subtitle}</Eyebrow>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <ul className="check-list">
                      {outcomes.map((outcome) => <li key={outcome}><span>+</span>{outcome}</li>)}
                    </ul>
                    <Link className="text-link" to={course.to}>View course details <Arrow /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="course-cta">
        <div className="wrap course-cta-inner">
          <div><Eyebrow>Ready when you are</Eyebrow><h2>Let’s find the right next step for you.</h2></div>
          <ButtonLink to="/student-registration-form/" variant="paper">Register your interest</ButtonLink>
        </div>
      </section>
    </>
  );
}

function CoursePage({ kind }) {
  const isBim = kind === 'bim';
  const title = isBim ? 'Nav Nirman' : 'Lakshaya Nirman';
  const image = isBim ? media.bim : media.nata;
  const eyebrow = isBim ? 'Professional BIM course' : 'NATA aspirants';
  const lead = isBim
    ? 'Unlock your potential in the AEC industry with practical Building Information Modeling and Revit training.'
    : 'Prepare for architecture studies with focused support for the National Aptitude Test in Architecture.';
  const details = courseOutcomes[isBim ? 'bim' : 'nata'];

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        image={image}
        imageAlt={`${title} training at Roshani Technologies`}
        ctaTo="/student-registration-form/"
        ctaLabel="Enquire about this course"
        secondaryTo="/courses/"
        secondaryLabel="View all courses"
      />
      <section className="section-space">
        <div className="wrap course-layout">
          <div className="course-main-copy">
            <Eyebrow>{isBim ? 'Design · Engineering · Construction' : 'Architecture admissions'}</Eyebrow>
            <h2>{isBim ? 'From sketch to intelligent structure.' : 'Build the aptitude to study architecture.'}</h2>
            {isBim ? (
              <>
                <p>
                  Building Information Modeling (BIM) is an intelligent, 3D model-based process used by architects,
                  engineers and construction professionals to plan, design, build and manage infrastructure more
                  efficiently. It brings geometry and project information together in a shared digital environment.
                </p>
                <p>
                  Roshani’s BIM and Revit masterclasses pair structured learning with practical case studies and
                  project-based work for students and professionals in the AEC domain.
                </p>
              </>
            ) : (
              <p>
                NATA measures an applicant’s aptitude for architecture through drawing and observation skills, sense
                of proportion, aesthetic sensitivity and critical thinking developed over time.
              </p>
            )}
            <ButtonLink to={isBim ? '/https-www-roshani-net-master-bim-revit-training-india/' : '/nata-training-institute-dream-big-excel-bigger-in-exams-with-indias-top-ranked-1/'} variant="dark">
              Read the course guide
            </ButtonLink>
          </div>
          <aside className="course-details">
            <h3>What you’ll focus on</h3>
            <ul className="check-list">
              {details.map((item) => <li key={item}><span>+</span>{item}</li>)}
            </ul>
            <Link className="text-link" to="/student-registration-form/">Ask about admission <Arrow /></Link>
          </aside>
        </div>
      </section>
      <section className="course-cta">
        <div className="wrap course-cta-inner">
          <div><Eyebrow>Ready when you are</Eyebrow><h2>Let’s find the right next step for you.</h2></div>
          <ButtonLink to="/student-registration-form/" variant="paper">Register your interest</ButtonLink>
        </div>
      </section>
    </>
  );
}

function RegistrationPage() {
  const features = [
    ['Teaching till student satisfaction', 'Learning continues until concepts are clear and understood.'],
    ['Best course content', 'Course material curated to make learning relevant and engaging.'],
    ['Expert, qualified faculty', 'Guidance from experienced faculty focused on student goals.'],
    ['International certification', 'Training aligned with current industry standards and recognized certification pathways.'],
    ['Industry-oriented curriculum', 'Practical learning that connects theory with workplace skills.'],
    ['Placement support', 'Career support for graduates seeking opportunities in government, multinational and private organizations.'],
  ];

  return (
    <>
      <PageHero
        eyebrow="Student registration"
        title="Make room for what you can become."
        lead="Share your interests with our team and we’ll help you explore the right course."
        image={media.hero}
        imageAlt="Roshani Technologies student training"
        ctaTo="/contact/"
        ctaLabel="Talk to our team"
      />
      <section className="section-space">
        <div className="wrap">
          <SectionTitle eyebrow="The learning experience" title="Support built around your progress." />
          <div className="feature-grid">
            {features.map(([title, copy], index) => (
              <article className="feature-card" key={title}>
                <span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="registration-band" id="registration-form">
        <div className="wrap registration-layout">
          <div>
            <Eyebrow>Enquire or register</Eyebrow>
            <h2>Tell us a little about what you want to learn.</h2>
            <p>Your email app will open with your enquiry addressed to Roshani Technologies.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

function EnquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [message, setMessage] = useState('');

  function submit(event) {
    event.preventDefault();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Course of interest: ${course}`,
      '',
      message,
    ].join('\n');
    window.location.href = `mailto:roshani@roshani.net?subject=${encodeURIComponent('Course enquiry')}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <label>
        Your name
        <input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
      </label>
      <label>
        Email address
        <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
      </label>
      <label>
        Course of interest
        <select required value={course} onChange={(event) => setCourse(event.target.value)}>
          <option value="">Choose a course</option>
          <option>Professional BIM / Revit</option>
          <option>NATA preparation</option>
          <option>Other training or consulting</option>
        </select>
      </label>
      <label>
        What would you like to know?
        <textarea rows="3" value={message} onChange={(event) => setMessage(event.target.value)} />
      </label>
      <button className="button button-dark" type="submit">Continue by email <Arrow diagonal /></button>
      <p className="form-note">This opens your default email application; your details are not stored on this website.</p>
    </form>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="A good conversation can start anywhere."
        lead="Talk to us about a course, a project or a partnership. Our team is based in Vadodara, Gujarat."
        image={media.hero}
        imageAlt="Roshani Technologies office and training programs"
        ctaTo="/student-registration-form/"
        ctaLabel="Send an enquiry"
        secondaryTo="/services/"
        secondaryLabel="Explore services"
      />
      <section className="section-space">
        <div className="wrap contact-layout">
          <div className="contact-details">
            <Eyebrow>Get in touch</Eyebrow>
            <h2>We’re here to help you take the next step.</h2>
            <div className="contact-item">
              <span>Visit</span>
              <a href="https://maps.google.com/?q=Technology+Park+Roshani+Karelibaug+Vadodara+Gujarat+390022" target="_blank" rel="noreferrer">
                Technology Park Roshani, near Karelibaug Water Tank, 11B Bhavani, Karelibagh, Vadodara, Gujarat 390022 <Arrow diagonal />
              </a>
            </div>
            <div className="contact-item">
              <span>Call</span>
              <a href="tel:+919375805150">+91 93758 05150</a>
              <a href="tel:+919408788205">+91 94087 88205</a>
            </div>
            <div className="contact-item">
              <span>Support</span>
              <a href="tel:+916351008797">+91 63510 08797</a>
            </div>
            <div className="contact-item">
              <span>Email</span>
              <a href="mailto:roshani@roshani.net">roshani@roshani.net <Arrow diagonal /></a>
            </div>
            <div className="contact-socials">
              <span>Follow Roshani</span>
              <a href="https://www.facebook.com/roshanicomputerservices/" target="_blank" rel="noreferrer">Facebook <Arrow diagonal /></a>
              <a href="https://www.instagram.com/roshanitechnologiespvt.ltd/" target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a>
              <a href="https://www.youtube.com/@ROSHNICOMPUTERSERVICES" target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a>
            </div>
          </div>
          <div className="contact-form-panel">
            <h3>Send an enquiry</h3>
            <p>Tell us what you’re looking for and we’ll help direct your question.</p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

function BlogPage() {
  const [featuredPost, ...otherPosts] = posts;
  return (
    <>
      <PageHero
        eyebrow="Roshani journal"
        title="Stories from the world of learning and design."
        lead="Ideas, course notes and updates from Roshani Technologies."
        image={media.bimStory}
        imageAlt="Roshani Technologies BIM training"
        ctaTo={featuredPost ? featuredPost.path : '/contact/'}
        ctaLabel={featuredPost ? 'Read the latest story' : 'Talk to our team'}
        secondaryTo="/about/"
        secondaryLabel="About Roshani"
      />
      <section className="section-space">
        <div className="wrap">
          <div className="blog-listing-heading">
            <SectionTitle eyebrow="The latest" title="From our journal" />
            <span>{posts.length} stories</span>
          </div>
          {featuredPost && <FeaturedArticleCard post={featuredPost} />}
          <div className="story-grid story-grid-all">
            {otherPosts.map((post, index) => (
              <ArticleCard
                key={post.url}
                post={post}
                image={index === 0 ? media.bimStory : index === 1 ? media.bim : index === 2 ? media.nataStory : index === 3 ? media.franchise : media.hero}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ArticlePage({ post }) {
  const title = cleanText(post.title.replace(/ - ROSHANI TECHNOLOGIES PVT LTD$/i, ''));
  const blocks = blocksFromText(bodyFor(post));
  const articleImage = post.image || media.bimStory;
  const hasOpeningVideo = post.path.includes('/opening-soon-new-institute-manjalpur-vadodara-rtpl/');

  return (
    <article className="article-page">
      <section className="article-hero">
        <div className="wrap article-hero-inner">
          <Link to="/blog/" className="back-link"><Arrow /> All stories</Link>
          <Eyebrow>{formatDate(post.published)} · {articleCategory(post)}</Eyebrow>
          <h1>{title}</h1>
          <div className="article-hero-image"><img src={articleImage} alt="" fetchPriority="high" /></div>
        </div>
      </section>
      <div className="wrap article-content-layout">
        <aside className="article-share">
          <span>Share the story</span>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(post.url)}`} target="_blank" rel="noreferrer">Facebook</a>
          <a href={`https://x.com/intent/post?url=${encodeURIComponent(post.url)}`} target="_blank" rel="noreferrer">X</a>
        </aside>
        <div className="rich-copy">
          {blocks.map((block, index) => {
            if (block.type === 'heading') return <h2 key={`${block.text}-${index}`}>{block.text}</h2>;
            if (block.type === 'list') return <p className="rich-list-item" key={`${block.text}-${index}`}><span>—</span>{block.text}</p>;
            if (block.type === 'video-link') return <a className="story-video-link" href={block.url} target="_blank" rel="noreferrer" key={block.url}>Watch the video on Instagram <Arrow diagonal /></a>;
            return <p key={`${block.text}-${index}`}>{block.text}</p>;
          })}
          {hasOpeningVideo && (
            <div className="video-embed">
              <iframe
                src={media.openingVideo}
                title="Roshani Technologies Manjalpur institute video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}
          <div className="article-end">
            <p>Want to learn more?</p>
            <ButtonLink to="/student-registration-form/" variant="dark">Ask us about a course</ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}

function GenericPage({ page }) {
  const title = cleanText(page.title.replace(/ - ROSHANI TECHNOLOGIES PVT LTD$/i, ''));
  const blocks = blocksFromText(bodyFor(page));
  return (
    <>
      <PageHero
        eyebrow="Roshani Technologies"
        title={title}
        ctaTo="/contact/"
        ctaLabel="Talk to our team"
      />
      <section className="section-space">
        <div className="wrap rich-copy generic-copy">
          {blocks.map((block, index) => {
            if (block.type === 'heading') return <h2 key={`${block.text}-${index}`}>{block.text}</h2>;
            if (block.type === 'list') return <p className="rich-list-item" key={`${block.text}-${index}`}><span>—</span>{block.text}</p>;
            return <p key={`${block.text}-${index}`}>{block.text}</p>;
          })}
          <ButtonLink to="/contact/" variant="dark">Talk to our team</ButtonLink>
        </div>
      </section>
    </>
  );
}

function ArchivePage() {
  const { slug, year, month, day } = useParams();
  const location = useLocation();
  const filteredPosts = useMemo(() => {
    if (year) {
      const prefix = `${year}-${month}-${day}`;
      return posts.filter((post) => (post.published || '').startsWith(prefix));
    }
    if (location.pathname.startsWith('/category/')) {
      const categorySlug = slug === 'updates' ? 'company-updates' : slug;
      return posts.filter((post) => articleCategorySlug(post) === categorySlug);
    }
    if (location.pathname.startsWith('/author/')) return slug === 'admin' ? posts : [];
    return [];
  }, [day, location.pathname, month, slug, year]);

  return (
    <>
      <PageHero
        eyebrow="Archive"
        title={year ? `Stories from ${formatDate(`${year}-${month}-${day}`)}` : `Stories: ${slug || 'all'}`}
        lead="Browse articles and updates from Roshani Technologies."
        ctaTo="/blog/"
        ctaLabel="Explore all stories"
      />
      <section className="section-space">
        <div className="wrap story-grid story-grid-all">
          {filteredPosts.length
            ? filteredPosts.map((post, index) => (
                <ArticleCard key={post.url} post={post} image={index % 2 ? media.nataStory : media.bimStory} />
              ))
            : <p className="archive-empty">No stories are available in this archive.</p>}
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found section-space">
      <div className="wrap">
        <Eyebrow>Page not found</Eyebrow>
        <h1>Let’s get you back on track.</h1>
        <p>The page may have moved. Explore our courses or return to the home page.</p>
        <ButtonLink to="/" variant="dark">Go to home</ButtonLink>
      </div>
    </section>
  );
}

function RoutedPage() {
  const location = useLocation();
  const path = normalizedPath(location.pathname);
  if (path === normalizedPath('/about/')) return <AboutPage />;
  if (path === normalizedPath('/services/')) return <ServicesPage />;
  if (path === normalizedPath('/courses/')) return <CoursesPage />;
  if (path === normalizedPath('/contact/')) return <ContactPage />;
  if (path === normalizedPath('/franchise/')) return <FranchisePage />;
  if (path === normalizedPath('/nav-nirman-professional-bim-course/')) return <CoursePage kind="bim" />;
  if (path === normalizedPath('/lakshaya-nirman-nata-aspirants/')) return <CoursePage kind="nata" />;
  if (path === normalizedPath('/student-registration-form/')) return <RegistrationPage />;
  if (path === normalizedPath('/blog/')) return <BlogPage />;
  if (path.startsWith('/category/') || path.startsWith('/author/') || /^\/20\d{2}\//.test(path)) return <ArchivePage />;
  if (path === normalizedPath('/')) return <HomePage />;
  if (path === normalizedPath('/sample-page/') && samplePage) return <GenericPage page={samplePage} />;
  const post = posts.find((item) => normalizedPath(item.path) === path);
  if (post) return <ArticlePage post={post} />;
  return <NotFoundPage />;
}

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<RoutedPage />} />
        <Route path="/:slug/" element={<RoutedPage />} />
        <Route path="/category/:slug/" element={<RoutedPage />} />
        <Route path="/author/:slug/" element={<RoutedPage />} />
        <Route path="/:year/:month/:day/" element={<RoutedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}
