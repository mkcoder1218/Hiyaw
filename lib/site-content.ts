const emails = ['hyawtechnologies@gmail.com'] as const;
const phones = [
  { number: '+251934971297', display: '+251 934 971 297' },
  { number: '+251962459693', display: '+251 962 459 693' },
  { number: '+251933894492', display: '+251 933 894 492' },
] as const;

export const company = {
  name: 'Hyaw Technologies',
  brand: 'Hyaw',
  url: 'https://www.hyaw.tech',
  email: emails[0],
  phone: phones[0].number,
  emails,
  phones,
  location: 'Addis Ababa, Ethiopia',
  description: 'Hyaw Technologies is a technology and digital growth company based in Addis Ababa, Ethiopia, offering SEO, GEO, AEO, software development, business automation and managed technology services.',
} as const;

export const serviceCatalog = [
  {
    slug: 'digital-visibility-growth',
    name: 'Digital Visibility & Growth',
    title: 'SEO, GEO & AEO Services in Ethiopia',
    summary: 'SEO, GEO and AEO services in Addis Ababa, Ethiopia. Improve Google search visibility and how AI tools such as ChatGPT and Gemini discover your business.',
    intro: 'Hyaw Technologies is an Addis Ababa-based technology and digital growth company offering integrated Search Engine Optimization (SEO), Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO). We help Ethiopian businesses become easier to find on Google and improve the accuracy and availability of information that ChatGPT, Gemini and other AI search platforms may retrieve. We begin with a visibility baseline, then prioritize technical, content and credibility improvements.',
    deliverables: [
      ['Technical SEO', 'Audit crawlability, indexing, metadata, canonical URLs, internal links, site structure and performance.'],
      ['Generative engine optimization (GEO)', 'Improve the accuracy, clarity and source-worthiness of company and service information that AI systems may retrieve.'],
      ['Answer engine optimization (AEO)', 'Create useful, direct answers to genuine customer questions using accessible, structured content.'],
      ['Local visibility', 'Review eligible Google Business Profiles, relevant directories and consistent company name, location and contact information.'],
      ['Evidence and authority', 'Identify opportunities for genuine customer reviews, permission-based case studies, relevant directory listings and independent references.'],
      ['Measurement', 'Track Google Search Console indexing, clicks and impressions, sampled AI mentions and citations, and qualified inquiries where data is available.'],
    ],
    audience: 'Real estate businesses, tour operators, healthcare providers, event companies and B2B service firms that depend on discovery and qualified inquiries.',
    faq: [
      ['Can Hyaw guarantee a first-place Google ranking or AI recommendation?', 'No. Rankings and AI answers are determined by independent platforms and can change. Hyaw improves the factors it can control and measures progress against agreed baselines.'],
      ['What is the difference between SEO, GEO and AEO?', 'SEO improves search discoverability; GEO focuses on visibility in generative AI answers; AEO focuses on making useful answers easy for search and answer systems to understand. They overlap and share a strong technical and content foundation.'],
      ['Can Hyaw help my business appear in ChatGPT and Gemini?', 'Hyaw can audit current AI visibility, improve accessible service information, identify missing evidence and monitor representative customer questions. Inclusion and recommendations remain decisions made by each AI platform.'],
      ['How much do SEO, GEO and AEO services cost in Ethiopia?', 'Hyaw prepares a quote based on your website condition, service scope, competition and reporting requirements. An initial audit, implementation and ongoing support can be scoped separately.'],
      ['Do I need a monthly contract?', 'Not necessarily. Technical fixes and initial content improvements can be delivered as a defined project. Ongoing monitoring, content updates and authority building can be agreed separately if your business needs them.'],
      ['Can Hyaw optimize an existing website?', 'Yes. We assess the current website and its search visibility first. A rebuild is recommended only when the existing system cannot support the necessary improvements economically.'],
      ['How will I know whether visibility has improved?', 'We compare agreed search queries, Google indexing and performance data, AI mention and citation rates, and relevant inquiries against a dated baseline. AI answers vary, so we repeat comparable tests rather than treating one answer as a ranking.'],
    ],
  },
  {
    slug: 'software-development',
    name: 'Software Development',
    title: 'Custom Software, Web & Mobile Development in Ethiopia',
    summary: 'Build reliable websites, mobile apps, APIs and custom business systems.',
    intro: 'Hyaw designs and engineers software around real business requirements. We work from discovery and product design to development, integration, validation and deployment.',
    deliverables: [
      ['Websites and web applications', 'Corporate websites, online catalogs, e-commerce and interactive business platforms.'],
      ['Mobile applications', 'Mobile workflows and customer-facing applications suited to the business requirements.'],
      ['Custom business systems', 'Internal platforms, CRM workflows, operations tools and management software.'],
      ['APIs and integrations', 'Connect existing tools, data and business systems with maintainable interfaces.'],
      ['Product delivery', 'Requirements, architecture, design, development, testing and deployment within an agreed project scope.'],
    ],
    audience: 'Businesses, startups and operating teams that need a new product, an improved website or a reliable internal system.',
    faq: [
      ['Does Hyaw build custom software?', 'Yes. Hyaw offers web, mobile, backend and business-system development based on agreed requirements and scope.'],
      ['Can Hyaw improve an existing application?', 'Yes. Existing systems can be assessed for performance, architecture, usability and integration opportunities before work is scoped.'],
    ],
  },
  {
    slug: 'business-automation-ai',
    name: 'Business Automation & AI',
    title: 'Business Automation & AI Solutions in Ethiopia',
    summary: 'Reduce repetitive work through practical workflow automation, integrations and AI assistants.',
    intro: 'Hyaw helps teams identify repetitive operational work and design appropriate software automation. AI is used when it suits the task, with attention to data handling, reliability and human review.',
    deliverables: [
      ['Workflow assessment', 'Map recurring work and identify steps that can be simplified or automated.'],
      ['Business integrations', 'Connect compatible systems to reduce duplicate data entry and manual handoffs.'],
      ['AI assistants', 'Design scoped assistants for appropriate business tasks and knowledge workflows.'],
      ['Reporting automation', 'Streamline recurring reports, alerts and operational visibility.'],
      ['Validation', 'Test expected behavior, failure cases and appropriate human oversight before rollout.'],
    ],
    audience: 'Businesses with repetitive workflows, fragmented tools, manual reports or growing operational complexity.',
    faq: [
      ['Does every automation need AI?', 'No. Rules-based workflows are often simpler and more reliable. Hyaw selects the method that fits the task.'],
      ['Can automation work with existing software?', 'Where systems expose compatible APIs or integration methods, Hyaw can assess and scope integrations.'],
    ],
  },
  {
    slug: 'managed-technology',
    name: 'Managed Technology Services',
    title: 'Website Maintenance, Hosting & Technical Support in Ethiopia',
    summary: 'Keep digital systems healthy through maintenance, deployment, monitoring and technical support.',
    intro: 'Hyaw offers ongoing technical care for agreed websites and software systems. The scope is based on the application, hosting environment and operational needs.',
    deliverables: [
      ['Maintenance', 'Maintain agreed software and website components, including planned updates.'],
      ['Hosting and deployment', 'Support appropriate deployment workflows and hosting configurations.'],
      ['Performance monitoring', 'Review operational signals and investigate agreed performance issues.'],
      ['Backups and security updates', 'Plan backups, restoration checks and dependency updates within the service agreement.'],
      ['Technical support', 'Define support channels, responsibilities and response expectations in the contract.'],
    ],
    audience: 'Businesses that need reliable technical maintenance without building a full in-house technology team.',
    faq: [
      ['Can Hyaw maintain a website it did not build?', 'Hyaw can assess existing software and propose a maintenance scope based on its condition, access and technology.'],
      ['Is support available on a recurring basis?', 'Yes. Recurring services can be agreed according to the system, support needs and defined responsibilities.'],
    ],
  },
] as const;

export const generalFaq = [
  ['What is Hyaw Technologies?', company.description],
  ['Where is Hyaw based?', 'Hyaw is based in Addis Ababa, Ethiopia. Contact the team to discuss local and remote project requirements.'],
  ['What services does Hyaw offer?', 'Digital Visibility & Growth (SEO, GEO and AEO), Software Development, Business Automation & AI, and Managed Technology Services.'],
  ['How can I contact Hyaw?', `Email ${company.emails.join(' or ')} or call ${company.phones.map(phone => phone.display).join(', ')} to discuss your requirements.`],
  ['Can Hyaw guarantee SEO rankings or AI mentions?', 'No. Hyaw improves discoverability and measures results, but independent search and AI platforms control their rankings and answers.'],
] as const;
