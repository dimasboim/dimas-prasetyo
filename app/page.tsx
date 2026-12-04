'use client';

import React from 'react';
import { motion, easeOut, easeInOut } from 'framer-motion';
import { skillGroups } from './skills';
import {
  Briefcase, Building2, GraduationCap, Mail, ArrowRight, Cpu,
  ClipboardList, Users, Terminal, Camera, Link, ChevronDown, ExternalLink,
} from 'lucide-react';
import CountUp from './components/CountUp';
import Carousel from './components/Carousel';

const personSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.dimas-prasetyo.com/#person',
      name: 'Dimas Prasetyo Tegar Asmoro',
      alternateName: 'Dimas Prasetyo',
      givenName: 'Dimas',
      familyName: 'Tegar Asmoro',
      jobTitle: 'Chief Technology Officer',
      description: 'Senior technology leader, lecturer, author, and doctoral candidate in Informatics based in Indonesia. Works on digital platforms, engineering organizations, and applied AI.',
      url: 'https://www.dimas-prasetyo.com',
      image: 'https://www.dimas-prasetyo.com/images/og-image.jpg',
      nationality: { '@type': 'Country', name: 'Indonesia' },
      worksFor: {
        '@type': 'Organization',
        name: 'PT Telkom Indonesia',
        url: 'https://www.telkom.co.id',
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Universitas Ahmad Dahlan',
        },
        {
          '@type': 'CollegeOrUniversity',
          name: 'Universitas Bunda Mulia',
          url: 'https://www.ubm.ac.id',
        },
        { '@type': 'CollegeOrUniversity', name: 'STMIK Swadharma' },
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          educationalLevel: 'Doctoral Degree',
          name: 'Doctor of Informatics (S3) — In Progress',
          recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Universitas Ahmad Dahlan' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          educationalLevel: "Master's Degree",
          name: 'Magister Ilmu Komputer (M.Kom.)',
          recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Universitas Bunda Mulia' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          educationalLevel: "Bachelor's Degree",
          name: 'Sarjana Komputer (S.Kom.), Teknik Informatika',
          recognizedBy: { '@type': 'CollegeOrUniversity', name: 'STMIK Swadharma' },
        },
      ],
      knowsAbout: [
        'Technology strategy',
        'Software architecture',
        'Platform engineering',
        'Machine learning',
        'Artificial intelligence',
        'Engineering management',
      ],
      knowsLanguage: [
        { '@type': 'Language', name: 'Indonesian', alternateName: 'id' },
        { '@type': 'Language', name: 'English', alternateName: 'en' },
      ],
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'ORCID',
        value: '0009-0005-0427-5735',
        url: 'https://orcid.org/0009-0005-0427-5735',
      },
      sameAs: [
        'https://orcid.org/0009-0005-0427-5735',
        'https://www.linkedin.com/in/dimasprasetyotegar',
        'https://instagram.com/dimasboim',
        'https://sinta.kemdiktisaintek.go.id/authors/scopusanalysis/6705952#!',
      ],
    },
    {
      '@type': 'Book',
      '@id': 'https://www.dimas-prasetyo.com/#book-pos',
      name: 'Integrasi Node.js dan Kotlin untuk Aplikasi Point of Sales Sederhana',
      author: { '@id': 'https://www.dimas-prasetyo.com/#person' },
      inLanguage: 'id',
      bookFormat: 'https://schema.org/Paperback',
      datePublished: '2026',
      isbn: '978-634-307-173-0',
      publisher: {
        '@type': 'Organization',
        name: 'Idebuku.id',
      },
    },
    {
      '@type': 'Book',
      '@id': 'https://www.dimas-prasetyo.com/#book-ml-ai-print',
      name: 'Machine Learning & Artificial Intelligence: Memahami Bagaimana Mesin Belajar dan Memanfaatkan Pembelajaran Mesin serta AI dalam Pekerjaan Sehari-hari',
      author: { '@id': 'https://www.dimas-prasetyo.com/#person' },
      inLanguage: 'id',
      bookFormat: 'https://schema.org/Paperback',
      isbn: '978-634-307-209-6',
      publisher: {
        '@type': 'Organization',
        name: 'Idebuku.id',
      },
    },
    {
      '@type': 'Book',
      '@id': 'https://www.dimas-prasetyo.com/#book-ml-ai-pdf',
      name: 'Machine Learning & Artificial Intelligence: Memahami Bagaimana Mesin Belajar dan Memanfaatkan Pembelajaran Mesin serta AI dalam Pekerjaan Sehari-hari',
      author: { '@id': 'https://www.dimas-prasetyo.com/#person' },
      inLanguage: 'id',
      bookFormat: 'https://schema.org/EBook',
      isbn: '978-634-307-210-2',
      publisher: {
        '@type': 'Organization',
        name: 'Idebuku.id',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.dimas-prasetyo.com/#website',
      url: 'https://www.dimas-prasetyo.com',
      name: 'Dimas Prasetyo',
      inLanguage: 'en',
      publisher: { '@id': 'https://www.dimas-prasetyo.com/#person' },
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://www.dimas-prasetyo.com/#webpage',
      url: 'https://www.dimas-prasetyo.com',
      name: 'Dimas Prasetyo | Senior Technology Leader',
      isPartOf: { '@id': 'https://www.dimas-prasetyo.com/#website' },
      about: { '@id': 'https://www.dimas-prasetyo.com/#person' },
      mainEntity: { '@id': 'https://www.dimas-prasetyo.com/#person' },
    },
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

const skillIcon = (title: string) => {
  if (title === 'Leadership') return <Users size={18} />;
  if (title === 'Delivery') return <ClipboardList size={18} />;
  if (title === 'Architecture & Platform') return <Cpu size={18} />;
  return <Terminal size={18} />;
};

const experience = [
  {
    period: '2024 – Present',
    role: 'Chief Technology Officer (CTO)',
    org: 'PadiUMKM — PT Telkom Indonesia, Jakarta',
    desc: 'Leads overall technology vision, platform reliability, data & AI strategy, and cross-functional engineering governance for Indonesia’s B2B MSME digital ecosystem. Accountable for the full engineering organization, architecture, delivery, security, and technology roadmap of Telkom’s B2B marketplace serving Indonesian MSMEs and state-enterprise procurement. Leads the applied-AI agenda (LLM → SQL → BigQuery conversational analytics), zero-downtime microservices modernization, and information security governance.',
  },
  {
    period: '2022 – 2024',
    role: 'VP of Engineering / Head of Engineering',
    org: 'PadiUMKM — PT Telkom Indonesia, Jakarta',
    desc: 'Scaled engineering squads, standardized CI/CD and quality pipelines, and modernized cloud infrastructure to support rapid transaction and user growth — establishing contract-first API design and automated regression coverage as the engineering organization grew.',
  },
  {
    period: 'Nov 2022 – Dec 2022',
    role: 'Vice President of IT',
    org: 'PT Eden Pangan Indonesia (Edenfarm), Jakarta',
    desc: 'Led the IT and engineering function of a B2B agritech supply-chain platform, covering team management, systems ownership, and technology planning during a leadership transition.',
  },
  {
    period: 'Nov 2021 – Nov 2022',
    role: 'Head of IT & Product',
    org: 'PT Cakra Radha Mustika — Kalbe Group, Jakarta',
    desc: 'Set technology strategy for the distribution arm of one of Southeast Asia’s largest pharmaceutical groups. Led both IT engineering and product management teams, and managed vendor selection, budget, and enterprise integration.',
  },
  {
    period: 'Sep 2020 – Nov 2021',
    role: 'Head of IT — Klik Dokter & Hallobumil',
    org: 'PT Medika Komunika Teknologi — Kalbe Group, Jakarta',
    desc: 'Owned technology strategy and delivery for two consumer healthtech platforms through the peak of pandemic-driven digital health demand. Rebuilt infrastructure and systems foundations for scale and availability.',
  },
  {
    period: '2016 – Sep 2020',
    role: 'Chief Technology Officer, Campaign.com',
    org: 'PT Uni Tokopo Teknologi, Jakarta',
    desc: 'Defined and executed technology strategy for a regional digital campaign platform. Built and led the full technology team across web, mobile, and backend, and partnered directly with the CEO on product and go-to-market technology enablement.',
  },
  {
    period: '2011 – 2016',
    role: 'Project Leader, Tokopo.com · Country Head Indonesia, Campaign.com',
    org: 'PT Uni Tokopo Teknologi & Pratu Pte Ltd, Jakarta / Singapore',
    desc: 'Led development of web and mobile products and ran IT project management for a Singapore-headquartered venture, then took country-level accountability for Indonesia as the delivery bridge to regional headquarters.',
  },
];

const books = [
  {
    cover: '/images/book-integrasi-nodejs-kotlin.jpg',
    title: 'Integrasi Node.js dan Kotlin untuk Aplikasi Point of Sales Sederhana',
    meta: 'Dimas Prasetyo Tegar Asmoro, S.Kom., M.Kom. · Idebuku.id · ISBN 978-634-307-173-0',
    desc: 'A course reference for Mobile Application Programming, covering backend integration between a Node.js REST API and an Android app built in Kotlin, using a simple Point-of-Sales (POS) case study. Walks through environment setup, relational database design with MySQL/XAMPP, building and consuming the REST API, authentication, and testing — with runnable code examples at every step.',
    links: [
      { label: 'Beli buku di Idebuku.id', href: 'https://idebuku.id/store/product/integrasi-node-js-dan-kotlin-untuk-aplikasi-point-of-sales-sederhana/' },
      { label: 'Baca e-book di Google Books', href: 'https://books.google.co.id/books?id=vIwbEgAAQBAJ&newbks=0&printsec=frontcover&pg=PA57&dq=integrasi+node.js+kotlin+point+of+sales&hl=en&source=newbks_fb&redir_esc=y#v=onepage&q&f=false' },
    ],
  },
  {
    cover: '/images/book-machine-learning-ai.jpg',
    title: 'Machine Learning & Artificial Intelligence: Memahami Bagaimana Mesin Belajar dan Memanfaatkan Pembelajaran Mesin serta AI dalam Pekerjaan Sehari-hari',
    meta: 'Dimas Prasetyo Tegar Asmoro, S.Kom., M.Kom. · Idebuku.id · ISBN 978-634-307-209-6 (cetak) · 978-634-307-210-2 (PDF)',
    desc: 'A plain-language introduction to AI for everyday readers and knowledge workers — how machines learn from examples, the large language models behind tools like ChatGPT, Claude, and Gemini, how to write effective prompts, how to set up AI agents, and how to apply these tools in day-to-day work. Told through stories and hands-on experiments rather than heavy formulas.',
    links: [
      { label: 'Beli buku di Idebuku.id', href: 'https://idebuku.id/store/product/machine-learning-artificial-intelligence-memahami-bagaimana-mesin-belajar-dan-memanfaatkan-pembelajaran-mesin-serta-ai-dalam-pekerjaan-sehari-hari/' },
    ],
  },
];

const highlights = [
  {
    title: 'VP of Engineering → Chief Technology Officer',
    desc: 'Scaled engineering squads and modernized cloud infrastructure as VP of Engineering / Head of Engineering (2022–2024) at PadiUMKM, then promoted to CTO in 2024 — now accountable for engineering, architecture, information security, and platform strategy of a national MSME marketplace inside Indonesia’s largest telecommunications group.',
  },
  {
    title: 'Applied AI in daily operations',
    desc: 'Embedded a natural-language-to-SQL assistant over BigQuery that lets non-technical commercial stakeholders self-serve GMV and revenue analysis, plus automated classification and triage of inbound bug reports.',
  },
  {
    title: 'End-to-end QA transformation',
    desc: 'Led contract-first API development, a shared engineering process commitment across squads, and a TypeScript/Playwright automation stack for a live microservices marketplace, cutting production defect escape rate.',
  },
  {
    title: 'Reliability & security posture',
    desc: 'Raised platform resilience through zero-downtime deployment patterns for NestJS microservices, centralized secret and certificate management with HashiCorp Vault, transport-security hardening, and CCU-to-DAU capacity planning.',
  },
  {
    title: 'Incident command & post-mortems',
    desc: 'Acted as incident commander for severity-level production incidents, then institutionalized the response with a severity classification framework, structured 5-Whys post-mortems, and enforced corrective-action follow-through.',
  },
  {
    title: 'Two mandates at Kalbe Group',
    desc: 'Held two consecutive leadership mandates — Head of IT for Klik Dokter and Hallobumil, then Head of IT & Product at Cakra Radha Mustika — covering regulated healthtech platforms and nationwide pharmaceutical distribution.',
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <motion.main className="site-shell" initial="hidden" animate="visible" variants={stagger}>
      {/* Hero Section */}
      <motion.section className="hero" variants={fadeUp}>
        <motion.div className="hero-copy" variants={stagger}>
          <motion.p className="eyebrow" variants={card}>
            Chief Technology Officer, PadiUMKM · Doctoral Candidate in Informatics
          </motion.p>
          <motion.h1 variants={card}>
            Dimas Prasetyo Tegar Asmoro
          </motion.h1>
          <motion.p className="intro" variants={card}>
            Technology executive, software architect, and informatics researcher with nearly two
            decades of experience leading digital platforms and engineering organizations across
            Indonesia. Currently CTO of PadiUMKM, PT Telkom Indonesia&rsquo;s national B2B
            marketplace for the MSME ecosystem, directing platform architecture, engineering
            governance, and applied AI initiatives that empower micro, small, and medium enterprises
            nationwide — guided by one principle: systems over heroes.
          </motion.p>
          <motion.div className="hero-actions" variants={stagger}>
            <motion.a className="button" href="mailto:dimasboim@gmail.com" variants={card} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Mail size={18} strokeWidth={2.5} />
              Contact me
            </motion.a>
            <motion.a className="button button-secondary" href="#experience" variants={card} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              View experience
              <ArrowRight size={18} strokeWidth={2.5} />
            </motion.a>
            <motion.a className="button button-secondary" href="/cv" variants={card} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              View CV
            </motion.a>
            <motion.a className="button button-secondary" href="https://www.linkedin.com/in/dimasprasetyotegar" variants={card} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} target="_blank" rel="noopener noreferrer">
              <Link size={16} /> LinkedIn
            </motion.a>
          </motion.div>

          {/* Stats Grid */}
          <motion.div className="stats-grid" variants={stagger}>
            <motion.div className="stat-card" variants={card} whileHover={{ y: -4 }}>
              <div className="stat-icon">
                <Briefcase size={26} strokeWidth={2} />
              </div>
              <span className="stat-number"><CountUp to={20} suffix="+" /></span>
              <p className="stat-label">Years in software engineering</p>
            </motion.div>
            <motion.div className="stat-card" variants={card} whileHover={{ y: -4 }}>
              <div className="stat-icon">
                <Building2 size={26} strokeWidth={2} />
              </div>
              <span className="stat-number"><CountUp to={6} /></span>
              <p className="stat-label">C-level & Head mandates held</p>
            </motion.div>
            <motion.div className="stat-card" variants={card} whileHover={{ y: -4 }}>
              <div className="stat-icon">
                <GraduationCap size={26} strokeWidth={2} />
              </div>
              <span className="stat-number"><CountUp to={19} suffix="+" /></span>
              <p className="stat-label">Years lecturing computer science</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div className="hero-visual" variants={fadeUp} transition={{ duration: 1, ease: easeOut }}>
          <motion.div
            className="media-shell"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.img
              src="/images/image-1.jpg"
              alt="Dimas Prasetyo Tegar Asmoro"
              initial={{ scale: 0.97 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, ease: easeInOut }}
            />
            <div className="media-caption">
              <p>Jakarta, Indonesia — technology leadership for platform, product, and people.</p>
            </div>
          </motion.div>
        </motion.div>
        <motion.a href="#signature" className="scroll-indicator" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} whileHover={{ y: -2 }}>
          <ChevronDown size={18} />
        </motion.a>
      </motion.section>

      {/* Leadership Signature */}
      <motion.section id="signature" className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Leadership signature</p>
          <h2>Operator CTO with a track record of shipping, scaling, and transforming.</h2>
        </div>
        <motion.div className="feature-grid" variants={stagger}>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Strategy to impact</h3>
            <p>Translate commercial goals into a sequenced technology roadmap with explicit bets, boundaries, and measurable outcomes across product, platform, and data.</p>
          </motion.article>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Systems over heroes</h3>
            <p>Build standards, tooling, and platform foundations that make the right thing easy — so delivery velocity survives team changes.</p>
          </motion.article>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Scaling teams</h3>
            <p>Grow accountable, high-trust engineering organizations with real leadership pipelines, pragmatic process, and coaching that produces successors.</p>
          </motion.article>
        </motion.div>
      </motion.section>

      {/* Selected Career Highlights */}
      <motion.section className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Selected career highlights</p>
          <h2>Ownership of the messy middle — legacy, delivery, reliability, and applied AI.</h2>
        </div>
        <motion.div className="feature-grid" variants={stagger}>
          {highlights.map((h) => (
            <motion.article key={h.title} className="feature-card" variants={card} whileHover={{ y: -4 }}>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      {/* Career at a glance — Carousel */}
      <motion.section className="section selected" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Career at a glance</p>
          <h2>Three chapters across telco, healthtech, and digital media.</h2>
        </div>
        <Carousel
          slides={[
            {
              image: '/images/image-2.jpg',
              badge: '2022 – Present',
              title: 'CTO, PadiUMKM — PT Telkom Indonesia',
              description: 'Leading engineering, architecture, and platform strategy for Indonesia’s national MSME marketplace.',
            },
            {
              image: '/images/image-4.jpg',
              badge: '2020 – 2022',
              title: 'Head of IT & Product, Kalbe Group',
              description: 'Led technology for regulated healthtech platforms and nationwide pharmaceutical distribution.',
            },
            {
              image: '/images/image-3.jpg',
              badge: '2016 – 2020',
              title: 'CTO, Campaign.com',
              description: 'Built and scaled the engineering and mobile platform behind a regional digital campaign business.',
            },
          ]}
          autoPlayMs={5500}
          ariaLabel="Career at a glance"
        />
      </motion.section>

      {/* Professional Experience Timeline */}
      <motion.section id="experience" className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Professional experience</p>
          <h2>Two decades of progressive technology leadership.</h2>
        </div>
        <motion.div className="timeline" variants={stagger}>
          {experience.map((e) => (
            <motion.div className="timeline-item" key={e.role} variants={card}>
              <div className="timeline-period">{e.period}</div>
              <div>
                <h3 className="timeline-role">{e.role}</h3>
                <p className="timeline-org">{e.org}</p>
                <p className="timeline-desc">{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Skills Section */}
      <motion.section id="skills" className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Capabilities & technology</p>
          <h2>Leadership, delivery, architecture, and hands-on craft.</h2>
        </div>
        <motion.div className="skills-groups" variants={stagger}>
          {skillGroups.map((group) => (
            <motion.div key={group.title} className="skills-group" variants={card}>
              <div className="skills-heading-row">
                <div className="skills-heading-left">
                  <span className="skills-heading-icon">{skillIcon(group.title)}</span>
                  <h3 className="skills-heading">{group.title}</h3>
                </div>
                <span className="skills-count" aria-label={`${group.items.length} skills`}>
                  {group.items.length}
                </span>
              </div>
              <div className="skills-grid">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Academic & Advisory */}
      <motion.section className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Academic & advisory</p>
          <h2>Teaching, advising, and mentoring alongside a full-time executive career.</h2>
        </div>
        <motion.div className="feature-grid" variants={stagger}>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Lecturer (Lektor) &amp; Journal Editor, 2007 – present</h3>
            <p>ITB Swadharma (2007–2020) and STMIK Jayakarta (2021–present). Teaches computer science and information systems (SINTA ID: 6705952), and serves as Editor for Jurnal Manajemen Informatika Jayakarta.</p>
          </motion.article>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Advisory</h3>
            <p>Advisor to founders and operators from seed to Series B on product–market fit, first-generation platforms, and early engineering hiring; enterprise transformation guidance and technical due diligence for investors.</p>
          </motion.article>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Speaking & mentoring</h3>
            <p>Talks on engineering leadership, platform building, and organizational design at Southeast Asian technology events; ongoing 1:1 mentoring of engineering managers and staff engineers.</p>
          </motion.article>
        </motion.div>
      </motion.section>

      {/* Publication */}
      <motion.section id="publication" className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Publication</p>
          <h2>Published author — hands-on references on mobile backend integration and applied AI.</h2>
        </div>
        <motion.div className="book-list" variants={stagger}>
          {books.map((book) => (
            <motion.div className="book-card" key={book.title} variants={card}>
              <div className="book-cover">
                <img src={book.cover} alt={`${book.title} — book cover`} loading="lazy" />
              </div>
              <div className="book-details">
                <h3>{book.title}</h3>
                <p className="book-meta">{book.meta}</p>
                <p className="book-desc">{book.desc}</p>
                <div className="book-links">
                  {book.links.map((link) => (
                    <motion.a
                      key={link.href}
                      className="button button-secondary"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {link.label}
                      <ExternalLink size={16} strokeWidth={2.5} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Education */}
      <motion.section id="education" className="section features" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <div className="section-intro">
          <p className="section-label">Education</p>
          <h2>Pursuing a doctorate, with both prior degrees cum laude and Best Graduate.</h2>
        </div>
        <motion.div className="feature-grid" variants={stagger}>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>Doctor of Informatics (S3) — In Progress</h3>
            <p>Universitas Ahmad Dahlan. Focus on applied software engineering and verifiable system governance.</p>
          </motion.article>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>M.Kom. — Magister Ilmu Komputer</h3>
            <p>Universitas Bunda Mulia, 2009–2012. Specialization in software development and e-commerce. Cum laude, GPA 3.73/4.00. Best Graduate, 2012.</p>
          </motion.article>
          <motion.article className="feature-card" variants={card} whileHover={{ y: -4 }}>
            <h3>S.Kom. — Sarjana Komputer</h3>
            <p>STMIK Swadharma, 2003–2007. Specialization in software development. Cum laude, GPA 3.71/4.00. Best Graduate, 2007.</p>
          </motion.article>
        </motion.div>
      </motion.section>

      {/* Contact Section */}
      <motion.section id="contact" className="section contact" variants={fadeUp} viewport={{ once: true, amount: 0.2 }}>
        <motion.div className="section-copy" variants={fadeUp}>
          <p className="section-label">Contact</p>
          <h2>Ready to shape technology, product, and people?</h2>
          <p>Let&rsquo;s connect on leadership, transformation, or digital strategy.</p>
          <motion.div className="contact-actions" variants={stagger}>
            <motion.a
              className="button button-primary"
              href="mailto:dimasboim@gmail.com"
              variants={card}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={18} strokeWidth={2.5} />
              dimasboim@gmail.com
            </motion.a>
            <motion.a
              className="button button-secondary"
              href="/cv/dimas-prasetyo-cv.pdf"
              download
              variants={card}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Download CV
            </motion.a>
          </motion.div>
          <motion.div className="social-links" variants={stagger}>
            <a className="social-link" href="https://www.linkedin.com/in/dimasprasetyotegar" target="_blank" rel="noopener noreferrer">
              <Link size={16} /> in/dimasprasetyotegar
            </a>
            <a className="social-link" href="https://instagram.com/dimasboim" target="_blank" rel="noopener noreferrer">
              <Camera size={16} /> @dimasboim
            </a>
            <a className="social-link" href="https://sinta.kemdiktisaintek.go.id/authors/scopusanalysis/6705952#!" target="_blank" rel="noopener noreferrer">
              <GraduationCap size={16} /> SINTA
            </a>
          </motion.div>
        </motion.div>
      </motion.section>
      </motion.main>
    </>
  );
}
