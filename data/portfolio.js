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
      copyrightYear: '2026',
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
      eyebrow: ' Computer Science · Data & Software Engineering',
      headlinePrefix: 'Designing reliable',
      headlineItalic: 'data systems',
      headlineSuffix: '& thoughtful web software.',
      subtitle:
        'I build software, keep learning data engineering, and am working toward becoming a full-stack developer—one practical project at a time.',
      primaryCta: {
        label: 'Explore Skills',
        href: '#skills',
      },
      secondaryCta: {
        label: 'Contact Me',
        href: '#contact',
      },
      highlights: [
        { label: 'Focus', value: 'Data Pipelines & Backend Systems' },
        { label: 'Stack', value: 'Python · SQL · JavaScript · C++'  },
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
        'Whether designing idempotent ETL pipelines in Python and dbt, tuning analytical queries in PostgreSQL and Snowflake, or shipping responsive full-stack web applications, I prioritize maintainability, clear documentation, and measurable reliability over unnecessary complexity.',
        'Outside of day-to-day engineering, I study distributed storage internals, contribute to open-source data tooling, and write technical notes on schema design and API ergonomics.',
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
          detail: 'Batch/streaming pipelines, REST/GraphQL APIs & cloud infrastructure',
        },
        {
          label: 'Engineering Ethos',
          value: 'Simple, Observable, Tested',
          detail: 'Strong typing, reproducible environments & clean data contracts',
        },
      ],
    },

    // ------------------------------------------------------------------------
    // 4. Skills Section (Four Organized Categories)
    // ------------------------------------------------------------------------
    skills: {
      eyebrow: '02 / Technical Stack',
      title: 'Core capabilities & tooling.',
      subtitle:
        'A focused toolkit spanning systems programming, analytical data modeling, modern web interfaces, and automated infrastructure.',
      categories: [
        {
          id: 'languages',
          title: 'Languages',
          description: 'Programming languages for scripting, systems programming, and application development.',
          items: ['Python', 'C++', 'JavaScript (ES6+)', 'Java'],
        },
        {
          id: 'data-databases',
          title: 'Data & Databases',
          description: 'Relational database systems for storing, querying, and managing application data.',
          items: [
            'MySQL',
            'PostgreSQL',
        ],
        },
        {
          id: 'web-development',
          title: 'Web Development',
          description: 'Frontend libraries and styling technologies for building responsive, accessible websites.',
          items: [
            'React',
            'Tailwind CSS',
            'HTML5 & CSS3',
          ],
        },
      ],
    },

    projects: {
      eyebrow: '04 / Projects',
      title: 'Projects',
      categories: [],
      items: [],
    },

    experience: {
      eyebrow: '05 / Experience',
      title: 'Experience',
      items: [],
    },

    // ------------------------------------------------------------------------
    // 6. Certifications Section
    // ------------------------------------------------------------------------
    certifications: {
      eyebrow: '05 / Credentials',
      title: 'Certifications & continuing study.',
      items: [
        {
          title: 'Information Technology Professional (IP)',
          issuer: 'Myanmar Computer Professionals Association',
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
      ],
    },

    // ------------------------------------------------------------------------
    // 7. Contact Section
    // ------------------------------------------------------------------------
    contact: {
      eyebrow: '06 / Contact',
      title: "Let's build something dependable.",
      description:
        'I am always glad to connect regarding Data Engineering, Backend Architecture, or Full-Stack Software Engineering opportunities—as well as thoughtful technical collaborations.',
      email: 'haythazinhtay2006@gmail.com',
      links: [
        {
          label: 'LinkedIn',
          url: 'https://www.linkedin.com/in/hay-thazin-htay-925099448/',
          description: 'Career history, endorsements & direct messages',
        },
        {
          label: 'GitHub',
          url: 'https://github.com/halcyon-htzh',
          description: 'Open-source tooling, pipelines & code samples',
        },
      ],
    },
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);
