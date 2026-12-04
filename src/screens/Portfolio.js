import React, { useEffect, useState } from 'react';
import '../styles/Portfolio.css';

const RESUME_PATH = '/KetanDevra_ReactNativeMobileApplicationDeveloper_Resume.pdf';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

const EXPERIENCE = [
  {
    role: 'Frontend Developer (React & React Native)',
    company: 'Appstrail Technology Pvt. Ltd.',
    period: 'May 2024 – Present',
    points: [
      'Develop and maintain web and cross-platform mobile application features using React.js, React Native, and TypeScript.',
      'Contribute to RutX, a multi-tenant field-sales agent application configured at the Salesforce level.',
      'Integrate Salesforce REST APIs with Salesforce-backed services for field-sales workflows.',
      'Contribute to publishing mobile applications on Google Play Store and Apple App Store.',
      'Work on over-the-air application updates using Expo Updates / EAS Update.',
      'Improve application UI and frontend performance.'
    ]
  },
  {
    role: 'Software Consultant',
    company: 'Exalogic Consulting',
    period: 'July 2019 – May 2024',
    points: [
      'Contributed to 10+ projects involving React Native mobile applications and React.js web interfaces.',
      'Worked on products across real estate and healthcare domains.',
      'Contributed to ICT, Provis Connect, and eDental Doctor.',
      'Developed user-facing functionality and integrated APIs.',
      'Resolved frontend issues and worked on UI and performance improvements.'
    ]
  }
];

const PROJECTS = [
  {
    id: 'rutx',
    name: 'RutX',
    category: 'Field Sales Management',
    platform: 'Mobile · Multi-tenant',
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Updates', 'Salesforce REST APIs'],
    description:
      'RutX is a multi-tenant field sales agent application used by multiple clients. It can be configured at the Salesforce level and supports role-based access for Field Sales Agents (FSA), Area Sales Managers (ASM), State Heads (SH), and National Heads (NH).',
    roles: [
      {
        title: 'Field Sales Agent (FSA)',
        points: [
          'View area-wise beats assigned by the manager.',
          'View assigned retailers and distributors.',
          'View and create ad-hoc orders for assigned retailers and distributors.',
          'See today’s assigned visits and complete them one by one with Google Maps route mapping.',
          'Day-in before starting visits.',
          'Day-out generates a daily performance report that can be shared with the manager over WhatsApp, email, and similar channels.'
        ]
      },
      {
        title: 'Area Sales Manager (ASM)',
        points: [
          'View all FSAs under their management.',
          'Assign beats to FSAs for visits.',
          'Review FSA performance such as visits, orders, customers, day-in, and day-out time.',
          'Track each FSA’s route.'
        ]
      },
      {
        title: 'State Head (SH)',
        points: [
          'View all ASMs under their management.',
          'View FSAs under each ASM in their hierarchy.',
          'Track ASM performance and drill down into FSAs under each ASM for visits, orders, customers, day-in, and day-out time.'
        ]
      },
      {
        title: 'National Head (NH)',
        points: [
          'View all State Heads under their management.',
          'View ASMs and FSAs across the national hierarchy.',
          'Track SH performance and drill down into ASMs and FSAs under each SH for visits, orders, customers, day-in, and day-out time.'
        ]
      }
    ]
  },
  {
    id: 'ict',
    name: 'ICT',
    category: 'Real Estate · International Capital Trading',
    platform: 'Mobile · Multi-role',
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Node.js',
      'REST APIs',
      'Microsoft OTA Updates',
      'Google Maps',
      'VR'
    ],
    description:
      'Mobile application for International Capital Trading (ICT), a privately owned real estate developer rooted in Abu Dhabi’s ethical sustainability goals. ICT develops and manages residential, retail, office, and hospitality properties across Abu Dhabi and beyond. The app supports prospecting, tenancy, property management, and on-ground services with Google Maps and VR experiences.',
    roles: [
      {
        title: 'Prospect',
        points: [
          'View and explore properties for rent or buy on the mobile application.',
          'Schedule a physical property visit.',
          'Negotiate the price.',
          'Receive the agreement for e-sign / overall signing.',
          'Upload post-dated cheques (PDC).'
        ]
      },
      {
        title: 'Tenant',
        points: [
          'Get app access for their rented or owned property for updates and requests.',
          'Raise repair requests.',
          'Request access to facilities such as the swimming pool and party hall.',
          'View rent payment and installment payment information.',
          'Raise guest visit requests and similar service requests.'
        ]
      },
      {
        title: 'Manager',
        points: [
          'List and manage assigned properties.',
          'Receive inquiries from prospects for visits and price negotiation.',
          'Send agreements to prospects.',
          'View cheques uploaded by prospects or tenants.',
          'Receive repair requests and assign them to the service team.',
          'Handle facility requests such as swimming pool bookings—assign slots and approve or reject.',
          'Manage overall operations related to assigned properties.'
        ]
      },
      {
        title: 'Service Engineers',
        points: [
          'View all assigned services.',
          'Visit properties using an access pass.',
          'Start and end a service by uploading before and after service evidence.'
        ]
      },
      {
        title: 'Admin',
        points: [
          'Add and update property managers and assign properties to them.',
          'View overall activity across the platform.'
        ]
      }
    ]
  },
  {
    id: 'provis-connect',
    name: 'Provis Connect',
    category: 'Real Estate',
    platform: 'Mobile · Multi-role',
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Node.js',
      'REST APIs',
      'Google Maps'
    ],
    description:
      'Provis Connect is a real-estate mobile application for property discovery, tenancy requests and payments, and day-to-day property operations for managers, service engineers, and admins.',
    roles: [
      {
        title: 'Prospect',
        points: [
          'View and explore properties for rent or buy on the mobile application.',
          'Schedule a physical property visit.',
          'Negotiate the price.',
          'Receive the agreement for signing.',
          'Upload post-dated cheques (PDC).'
        ]
      },
      {
        title: 'Tenant',
        points: [
          'Get app access for their rented or owned property for updates and requests.',
          'Raise repair requests.',
          'Request access to facilities such as the swimming pool and party hall.',
          'View rent payment and installment payment information.',
          'Raise guest visit requests and similar service requests.'
        ]
      },
      {
        title: 'Manager',
        points: [
          'List and manage assigned properties.',
          'Receive inquiries from prospects for visits and price negotiation.',
          'Send agreements to prospects.',
          'View cheques uploaded by prospects or tenants.',
          'Receive repair requests and assign them to the service team.',
          'Handle facility requests such as swimming pool bookings—assign slots and approve or reject.',
          'Manage overall operations related to assigned properties.'
        ]
      },
      {
        title: 'Service Engineers',
        points: [
          'View all assigned services.',
          'Visit properties using an access pass.',
          'Start and end a service by uploading before and after service evidence.'
        ]
      },
      {
        title: 'Admin',
        points: [
          'Add and update property managers and assign properties to them.',
          'View overall activity across the platform.'
        ]
      }
    ]
  },
  {
    id: 'edental',
    name: 'eDental Doctor',
    category: 'Healthcare · Exam Prep',
    platform: 'Web · Multi-role',
    stack: ['React.js', 'Node.js', 'TypeScript', 'REST APIs'],
    description:
      'eDental Doctor is a dentist mock-test portal built for exam preparation. Students can practice with mock and previous-year questions, while teachers and admins manage content and learning support.',
    roles: [
      {
        title: 'User (Students)',
        points: [
          'Sign up and access the dentist exam preparation portal.',
          'Prepare for exams using mock questions.',
          'Practice with previous-year question examples.'
        ]
      },
      {
        title: 'Teacher',
        points: [
          'Support students with one-to-one questions and guidance.',
          'Help students prepare through focused Q&A and practice support.'
        ]
      },
      {
        title: 'Admin',
        points: [
          'Add and manage exam questions on the portal.',
          'Oversee overall question content for student preparation.'
        ]
      }
    ]
  }
];

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    items: ['React.js', 'React Native', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3']
  },
  {
    title: 'Mobile',
    items: [
      'React Native',
      'Android',
      'iOS',
      'Expo EAS Update',
      'OTA Updates',
      'Google Play Console',
      'App Store Connect'
    ]
  },
  {
    title: 'APIs & Integrations',
    items: ['REST APIs', 'Salesforce REST APIs', 'Salesforce SDK', 'Third-party API Integration']
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'NestJS', 'PostgreSQL', 'MySQL', 'MongoDB']
  },
  {
    title: 'Tools',
    items: ['Git', 'Jira', 'Figma', 'Cloudflare']
  }
];

const STATS = [
  { value: '7+', label: 'Years experience' },
  { value: '10+', label: 'Apps published' },
  { value: '10+', label: 'Projects' },
  { value: '3', label: 'Product domains' }
];

const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Bangalore University',
    period: '2015 – 2018'
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Jai Narain Vyas University, Jodhpur',
    period: '2012 – 2015'
  }
];

const CERTS = [
  'Programming in C++ — NPTEL, IIT Kharagpur',
  'Introduction to Modern Application Development — NPTEL, IIT Madras',
  'Cloud Computing — NPTEL, IIT Kharagpur'
];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const ids = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActive(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={`site-nav ${scrolled ? 'is-solid' : ''}`}>
        <div className="wrap nav-inner">
          <button type="button" className="brand" onClick={() => go('home')}>
            Ketan Devra
          </button>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className={active === item.id ? 'is-active' : ''}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="btn btn-outline btn-sm" href={RESUME_PATH} download>
              Resume
            </a>
            <button
              type="button"
              className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="nav-mobile wrap" aria-label="Mobile">
            {NAV.map((item) => (
              <button key={item.id} type="button" onClick={() => go(item.id)}>
                {item.label}
              </button>
            ))}
            <a href={RESUME_PATH} download className="btn btn-fill">
              Download Resume
            </a>
          </nav>
        )}
      </header>

      <main id="main">
        <section id="home" className="hero wrap">
          <p className="label">React Native · React.js · TypeScript</p>
          <h1>Ketan Devra</h1>
          <p className="hero-lead">
            React Native Mobile Application Developer with 7+ years of experience building
            cross-platform mobile and web products. Focused on production apps, API integrations,
            OTA updates, and shipping to the Play Store and App Store.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-fill" onClick={() => go('projects')}>
              View work
            </button>
            <button type="button" className="btn btn-outline" onClick={() => go('contact')}>
              Contact
            </button>
            <a className="btn btn-text" href={RESUME_PATH} download>
              Download resume
            </a>
          </div>
          <dl className="hero-meta">
            <div>
              <dt>Location</dt>
              <dd>Bengaluru, India</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>7+ years</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Mobile & frontend</dd>
            </div>
          </dl>
        </section>

        <section id="about" className="section wrap">
          <div className="section-grid">
            <h2>About</h2>
            <div className="prose">
              <p>
                I&apos;m Ketan Devra, a software developer based in Bengaluru, India, with over 7 years of
                experience building web and mobile applications.
              </p>
              <p>
                My primary expertise is React Native and React.js, with additional experience in Next.js,
                TypeScript, Node.js, REST APIs, and Salesforce integrations.
              </p>
              <p>
                I have contributed to more than 10 projects and helped publish over 10 mobile applications
                on Google Play Store and Apple App Store, across field sales, real estate, and healthcare.
              </p>
              <p>
                I focus on practical problem-solving, clear user experiences, and applications that are
                reliable and maintainable in production.
              </p>
            </div>
          </div>

          <ul className="stat-row" aria-label="Career highlights">
            {STATS.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="section wrap">
          <div className="section-grid">
            <h2>Experience</h2>
            <div className="exp-list">
              {EXPERIENCE.map((job) => (
                <article key={job.company} className="exp-item">
                  <header className="exp-head">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="exp-company">{job.company}</p>
                    </div>
                    <p className="exp-period">{job.period}</p>
                  </header>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section wrap">
          <div className="section-grid">
            <h2>Projects</h2>
            <div className="project-list">
              {PROJECTS.map((project) => (
                <article key={project.id} className="project-item">
                  <div className="project-top">
                    <h3>{project.name}</h3>
                    <p className="project-meta">
                      {project.category} · {project.platform}
                    </p>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  {project.roles?.length > 0 && (
                    <div className="project-roles">
                      {project.roles.map((role) => (
                        <div key={role.title} className="project-role">
                          <h4>{role.title}</h4>
                          <ul>
                            {role.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                  {project.highlights?.length > 0 && (
                    <ul className="project-highlights">
                      {project.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="tag-list">
                    {project.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section wrap">
          <div className="section-grid">
            <h2>Skills</h2>
            <div className="skills-list">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="skill-row">
                  <h3>{group.title}</h3>
                  <p>{group.items.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section wrap">
          <div className="section-grid">
            <h2>Education</h2>
            <div className="edu-block">
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="edu-item">
                  <h3>{edu.degree}</h3>
                  <p>{edu.school}</p>
                  <span>{edu.period}</span>
                </article>
              ))}

              <div className="certs">
                <h3>Certifications</h3>
                <ul>
                  {CERTS.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
                <p className="langs">Languages: English (Fluent), Hindi (Fluent)</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section wrap contact">
          <div className="section-grid">
            <h2>Contact</h2>
            <div>
              <p className="contact-lead">
                Open to discussing mobile application development roles, product work, and collaborations.
              </p>
              <div className="hero-actions">
                <a className="btn btn-fill" href="mailto:ketandevra3@gmail.com">
                  Email
                </a>
                <a
                  className="btn btn-outline"
                  href="https://www.linkedin.com/in/imketandevra/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a className="btn btn-outline" href="tel:+919636933097">
                  Phone
                </a>
                <a className="btn btn-text" href={RESUME_PATH} download>
                  Download resume
                </a>
              </div>
              <dl className="contact-dl">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:ketandevra3@gmail.com">ketandevra3@gmail.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href="tel:+919636933097">+91 96369 33097</a>
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Bengaluru, India</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Ketan Devra</p>
          <p>React Native · React.js · TypeScript</p>
        </div>
      </footer>
    </div>
  );
}
