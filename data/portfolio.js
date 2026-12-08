/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Customize every section of your portfolio from this single file.
 * No HTML or rendering code needs to be edited to update your details.
 */
(function (global) {
  'use strict';

  const PORTFOLIO_DATA = {
    // ------------------------------------------------------------------------
    // 1. Site Identity & Navigation
    // ------------------------------------------------------------------------
    profile: {
      name: 'Hay Thazin Htay',
      monogram: 'HTZH',
      role: 'Data Engineer & Software Developer',
      photo: './images/professionalphoto.jpg',
      photoAlt: 'Portrait of Hay Thazin Htay',
      location: 'Yangon, Myanmar',
      availability: 'Open to Software & Data Engineering roles',
      statusLabel: 'OPEN TO INTERNSHIPS & JUNIOR ROLES',
    },

    navigation: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'certifications', label: 'Certifications' },
      { id: 'contact', label: 'Contact' },
    ],

    // ------------------------------------------------------------------------
    // 2. Hero Section
    // ------------------------------------------------------------------------
    hero: {
      eyebrow: 'Computer Science · Data & Software Engineering',
      blueprintCard: {
        label: 'SYSTEMS BLUEPRINT',
        identifier: 'HT / DATA-01',
        status: 'LIVE TRACE',
      },
      headlinePrefix: 'Designing reliable',
      headlineItalic: 'data systems',
      headlineSuffix: '& thoughtful web software.',
      subtitle:
        'I build software, keep learning data engineering, and am working toward becoming a full-stack developer__one practical project at a time.',
      primaryCta: {
        label: 'Explore Stack',
        href: '#skills',
      },
      secondaryCta: {
        label: 'Contact Me',
        href: '#contact',
      },
      terminal: {
        command: 'hay@sys:~$ inspect --profile',
        rows: [
          { key: 'TRACK', value: 'Data Engineering + Full-Stack Web' },
          { key: 'CORE_LANGS', value: 'Python · C++ · JS (ES6+) · Java' },
          { key: 'DATABASES', value: 'PostgreSQL · MySQL' },
          { key: 'LOCATION', value: 'Yangon, MM (Remote / Hybrid)' },
        ],
      },
      highlights: [
        { label: 'Focus', value: 'Data Pipelines & Backend Systems' },
        { label: 'Stack', value: 'Python · SQL · JavaScript · C++' },
        { label: 'Location', value: 'Yangon, Myanmar (Remote / Hybrid)' },
      ],
    },

    // ------------------------------------------------------------------------
    // 3. About Section
    // ------------------------------------------------------------------------
    about: {
      eyebrow: '01 / About',
      title: 'Engineering clarity from complex systems.',
      paragraphs: [
        'With a foundation in Information Technology and Computer Science, my work sits at the intersection of Data Engineering and Software Development. I enjoy turning ambiguous operational bottlenecks into deterministic, well-tested software and observable data workflows.',
        'Whether designing idempotent ETL pipelines in Python, writing analytical queries in PostgreSQL and MySQL, or shipping responsive web interfaces, I prioritize maintainability, clear documentation, and measurable reliability over unnecessary complexity.',
        'Outside of day-to-day study and coding, I explore database internals, practice algorithmic problem solving, and document technical notes on schema design and clean architecture.',
      ],
      principles: [
        { code: '01', label: 'Data Contracts', detail: 'Schema-first thinking & predictable outputs' },
        { code: '02', label: 'Clean Code', detail: 'Readable modules, clear naming & low coupling' },
        { code: '03', label: 'Continuous Study', detail: 'Hands-on labs, SQL drills & systems depth' },
      ],
      facts: [
        {
          label: 'Education',
          value: 'Bachelor in Computer Science',
          detail: 'Focus on Data Engineering, Databases & Software Architecture',
        },
        {
          label: 'Primary Focus',
          value: 'Data & Software Engineering',
          detail: 'SQL data modeling, Python workflows & full-stack web apps',
        },
        {
          label: 'Engineering Ethos',
          value: 'Simple, Observable, Tested',
          detail: 'Structured schemas, reproducible setups & clean interfaces',
        },
      ],
    },

    // ------------------------------------------------------------------------
    // 4. Skills Section (Interactive Filter Tabs + Proficiency & Context)
    // ------------------------------------------------------------------------
    skills: {
      eyebrow: '02 / Technical Stack',
      title: 'Core capabilities & tooling.',
      subtitle:
        'Filter by domain to inspect proficiency levels, core technologies, and how I apply each tool across data and web engineering.',
      activeStudy: [
        'ETL Pipeline Design',
        'Analytical SQL Modeling',
        'Full-Stack API Integration',
        'Git & CLI Workflows',
      ],
      categories: [
        {
          id: 'languages',
          title: 'Languages',
          code: 'LANG',
          description: 'Programming languages for scripting, systems programming, and application development.',
          items: [
            {
              name: 'Python',
              level: 'Core',
              proficiency: 55,
              context: 'Data processing scripts, automation workflows, and backend problem solving.',
            },
            {
              name: 'JavaScript (ES6+)',
              level: 'Building',
              proficiency: 70,
              context: 'Interactive DOM logic, client-side state management, and modern web apps.',
            },
            {
              name: 'C++',
              level: 'Working',
              proficiency: 75,
              context: 'Data structures, algorithms, memory fundamentals, and CS coursework.',
            },
            {
              name: 'Java',
              level: 'Foundational',
              proficiency: 40,
              context: 'Object-oriented design, structured class hierarchies, and software principles.',
            },
          ],
        },
        {
          id: 'data-databases',
          title: 'Data & Databases',
          code: 'DATA',
          description: 'Relational database systems for storing, querying, and managing application data.',
          items: [
            {
              name: 'PostgreSQL',
              level: 'Foundational',
              proficiency: 20,
              context: 'Relational schema design, complex joins, aggregations, and data integrity.',
            },
            {
              name: 'MySQL',
              level: 'Building',
              proficiency: 60,
              context: 'Structured CRUD modeling, indexing basics, and transactional storage.',
            },
          ],
        },
        {
          id: 'web-development', 
          title: 'Web Development',
          code: 'WEB',
          description: 'Frontend libraries and styling technologies for building responsive, accessible websites.',
          items: [
            {
              name: 'HTML5 & CSS3',
              level: 'Core',
              proficiency: 80,
              context: 'Semantic document structure, responsive grid/flex layouts, and accessibility.',
            },
            {
              name: 'Tailwind CSS',
              level: 'Foundational',
              proficiency: 30,
              context: 'Rapid design systems, utility-first UI composition, and theme tokens.',
            },
            {
              name: 'React',
              level: 'Foundational',
              proficiency: 30,
              context: 'Component-based interfaces, state hooks, and reusable UI architecture.',
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // 5. Projects Section (Empty array renders polished "Currently Building" view)
    // ------------------------------------------------------------------------
    projects: {
      eyebrow: '03 / Projects',
      title: 'Selected builds & engineering queue.',
      subtitle:
        'Curating documented case studies with architecture notes, schemas, and live demos as I finish each milestone.',
      emptyState: {
        badge: 'BUILD QUEUE IN PROGRESS',
        terminalTitle: 'projects.queue --status=active',
        headline: 'Hands-on systems currently in development.',
        description:
          'I am actively building practical projects across data pipelines, relational database design, and full-stack web interfaces. Detailed case studies and repositories will be published here as each build reaches completion.',
        tracks: [
          {
            code: 'TRK-01',
            title: 'Python & SQL Data Pipeline',
            status: 'In Progress',
            summary: 'Automated ingestion, schema validation, and analytical transformation into PostgreSQL.',
            stack: ['Python', 'PostgreSQL', 'SQL'],
          },
          {
            code: 'TRK-02',
            title: 'Full-Stack Web Application',
            status: 'Planned',
            summary: 'Responsive React frontend paired with structured relational data storage and clean REST endpoints.',
            stack: ['React', 'JavaScript', 'Tailwind CSS'],
          },
          {
            code: 'TRK-03',
            title: 'CS Algorithms & Systems Lab',
            status: 'Ongoing',
            summary: 'Core data structures, performance benchmarks, and clean implementations in C++ and Java.',
            stack: ['C++', 'Java', 'Algorithms'],
          },
        ],
        ctaLabel: 'Follow Builds on GitHub',
        ctaUrl: 'https://github.com/halcyon-htzh',
      },
      categories: [],
      items: [],
    },

    // ------------------------------------------------------------------------
    // 6. Experience Section (Empty array renders polished Academic Focus view)
    // ------------------------------------------------------------------------
    experience: {
      eyebrow: '04 / Experience',
      title: 'Academic foundation & trajectory.',
      subtitle:
        'Preparing for my first industry internship or junior engineering role through computer science study and verified technical credentials.',
      emptyState: {
        badge: 'CAREER STATUS READY FOR FIRST ROLE',
        headline: 'Building an engineering foundation before my first industry role.',
        description:
          'While I have not yet held a formal full-time engineering role, my focus is on building real technical depth through Computer Science coursework, industry-recognized credentials, and hands-on system builds.',
        milestones: [
          {
            phase: 'Academic Track',
            title: 'B.Sc. in Computer Science (Undergraduate)',
            period: 'Current',
            detail:
              'Studying core computer science fundamentalsâ€”data structures, algorithms, relational databases, and software engineering principles.',
          },
          {
            phase: 'Credentialing',
            title: 'IT Professional & Data Engineering Study',
            period: '2026',
            detail:
              'Earned the Myanmar Computer Professionals Association IP credential alongside structured DataCamp coursework in SQL, Data Science, and Data Engineering.',
          },
          {
            phase: 'Next Milestone',
            title: 'Seeking Data or Software Engineering Internship',
            period: 'Open Now',
            detail:
              'Ready to contribute to real-world backend services, data pipelines, or full-stack web teams in Yangon or remote environments.',
          },
        ],
        ctaLabel: 'Discuss an Opportunity',
        ctaHref: '#contact',
      },
      items: [],
    },

    // ------------------------------------------------------------------------
    // 7. Certifications Section
    // ------------------------------------------------------------------------
    certifications: {
      eyebrow: '05 / Credentials',
      title: 'Certifications & continuing study.',
      items: [
        {
          title: 'Information Technology Professional (IP)',
          issuer: 'Myanmar Computer Professionals Association',
          year: 'Certified',
        },
        {
          title: 'Understanding Data Science',
          issuer: 'DataCamp',
          year: 'Aug 2026',
          credentialId: '14f12e18697fb6fb9f33b89cb9d824566065dba4',
          url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/14f12e18697fb6fb9f33b89cb9d824566065dba4',
        },
        {
          title: 'Introduction to SQL',
          issuer: 'DataCamp',
          year: 'Nov 2026',
          credentialId: '83bd976b81de6a2fdf539ae656d48f0270a53680',
          url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/83bd976b81de6a2fdf539ae656d48f0270a53680',
        },
        {
          title: 'Understanding Data Engineering',
          issuer: 'DataCamp',
          year: 'Nov 2026',
          credentialId: '33dbe9bf8caa8b2099a42cc98a25dc7b2878f5a7',
          url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/33dbe9bf8caa8b2099a42cc98a25dc7b2878f5a7',
        },
        {
          title: 'Intermediate SQL',
          issuer: 'DataCamp',
          year: 'Dec 2026',
          credentialId: 'b919e25ebd9fa3cb57f0568f3a553357e851d676',
          url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/b919e25ebd9fa3cb57f0568f3a553357e851d676',
        },
      ],
    },

    // ------------------------------------------------------------------------
    // 8. Contact Section
    // ------------------------------------------------------------------------
    contact: {
      eyebrow: '06 / Contact',
      title: "Let's build something dependable.",
      description:
        'I am always glad to connect regarding Data Engineering, Backend Architecture, or Full-Stack Software Engineering opportunitiesâ€”as well as thoughtful technical collaborations.',
      email: 'haythazinhtay2006@gmail.com',
      links: [
        {
          label: 'LinkedIn',
          handle: 'in/hay-thazin-htay',
          url: 'https://www.linkedin.com/in/hay-thazin-htay-925099448/',
          description: 'Career profile, credentials & direct messages',
        },
        {
          label: 'GitHub',
          handle: '@halcyon-htzh',
          url: 'https://github.com/halcyon-htzh',
          description: 'Repositories, code samples & ongoing builds',
        },
      ],
    },
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);

