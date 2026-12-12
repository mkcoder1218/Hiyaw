export type InsightArticle = {
  slug: string;
  category: string;
  title: string;
  description: string;
  answer: string;
  services: readonly string[];
  related: readonly string[];
  sections: readonly (readonly [heading: string, paragraphs: readonly string[]])[];
  checklist: readonly string[];
  sources: readonly (readonly [label: string, href: string])[];
};

export const articles: readonly InsightArticle[] = [
  {
    "slug": "generative-engine-optimization-ethiopia",
    "category": "AI search",
    "title": "Generative Engine Optimization (GEO) in Ethiopia: a practical guide",
    "description": "Learn what GEO means, how Ethiopian businesses can improve AI search discoverability and how to measure visibility without promising recommendations.",
    "answer": "Generative Engine Optimization (GEO) is the practice of improving how accurately and readily a business can be discovered in AI-generated answers. For Ethiopian businesses, it starts with useful public information about real services, location, expertise and evidence, supported by technically accessible websites.",
    "services": [
      "geo-services",
      "seo-geo-audit"
    ],
    "related": [
      "seo-vs-geo-vs-aeo",
      "improve-chatgpt-gemini-visibility"
    ],
    "sections": [
      [
        "What GEO is — and what it is not",
        [
          "In this guide, GEO means Generative Engine Optimization, not geographic information systems or GPS services. It concerns AI-assisted discovery, such as when a buyer asks for Ethiopian software companies or compares providers in Addis Ababa.",
          "A recommendation can depend on the question, available sources, geography, search capabilities and the model. Improving your website does not give you control over another platform's answers."
        ]
      ],
      [
        "Start with a clear company identity",
        [
          "Write a short factual description that identifies your company, actual location, services and contact method. Make the same details consistent on your website and legitimate business profiles. If you serve customers remotely, distinguish that from having a customer-facing office.",
          "For example, a tour operator can publish actual itineraries, trip inclusions and booking terms. A software business can explain the systems it develops, its delivery process and approved project examples. These details help a prospective customer evaluate the business."
        ]
      ],
      [
        "Make the information discoverable",
        [
          "Ensure useful pages have stable URLs, descriptive titles, readable HTML and links from other relevant pages. Check that robots.txt and hosting protections do not unintentionally prevent intended search crawlers from accessing the public site. Use a sitemap to support discovery.",
          "Google's guidance for its generative search features builds on existing search fundamentals. There is no universal special tag that guarantees inclusion in AI answers."
        ]
      ],
      [
        "Build evidence and measure the result",
        [
          "Choose a fixed set of non-branded customer questions and record the platform, date, answer, cited pages and competitors. Separately test whether the system correctly identifies your business when named. This distinguishes recognition from organic discovery.",
          "For a hypothetical set of 20 questions tested once on two platforms, 8 mentions in 40 answers would represent a 20% sampled mention rate. Repeat under comparable conditions and record changes; do not interpret one run as a permanent ranking."
        ]
      ]
    ],
    "checklist": [
      "Document company facts and actual service scope.",
      "Check crawlability and canonical URLs.",
      "Publish original evidence and useful customer answers.",
      "Record non-branded visibility before and after changes."
    ],
    "sources": [
      [
        "Google: optimizing for generative AI search",
        "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      ],
      [
        "OpenAI: web search and publisher access",
        "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt"
      ],
      [
        "Bing: AI Performance report",
        "https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c"
      ]
    ]
  },
  {
    "slug": "seo-vs-geo-vs-aeo",
    "category": "AI search",
    "title": "SEO vs. GEO vs. AEO: which does your business need?",
    "description": "Understand the difference between SEO, generative engine optimization and answer engine optimization, with practical examples for Ethiopian companies.",
    "answer": "SEO focuses on search-engine discoverability, GEO on visibility in AI-generated responses, and AEO on making answers to customer questions easy to understand and retrieve. They overlap: a useful, accessible website and credible business information support all three.",
    "services": [
      "seo-services",
      "geo-services",
      "aeo-services"
    ],
    "related": [
      "generative-engine-optimization-ethiopia",
      "seo-cost-ethiopia"
    ],
    "sections": [
      [
        "SEO: capture relevant search demand",
        [
          "A customer searching for website development in Addis Ababa may want to compare suppliers and request a quote. A useful commercial page should explain the actual service, suitable customers, scope and contact process. Technical checks ensure that the page can be found and read.",
          "Measure search impressions, clicks and qualified inquiries, not just the position of a single keyword. Search performance can vary by device, location and time."
        ]
      ],
      [
        "GEO: improve visibility in generated answers",
        [
          "A customer may instead ask an AI assistant to recommend several Ethiopian developers. GEO work examines the evidence available to support that response, including accurate company descriptions, genuine case studies and independent mentions.",
          "Track whether the business is mentioned, whether a source is cited and whether its services are described accurately. An AI mention and a website citation are different observations."
        ]
      ],
      [
        "AEO: answer the customer's real question",
        [
          "A buyer asking how long a corporate website takes needs a direct explanation of the factors involved, such as design scope, content readiness and integrations. Put the short answer first, then explain the assumptions and what the customer should prepare.",
          "Do not create dozens of near-identical pages for minor variations of the same question. Group related answers together and keep them accurate."
        ]
      ],
      [
        "Choose the work according to your bottleneck",
        [
          "If the site has indexing errors, fix accessibility first. If important services have no dedicated information, improve the service content. If people can find the business but AI systems describe it incorrectly, investigate the sources of conflicting information.",
          "For a growing company, an initial technical and content assessment can cover all three disciplines. Ongoing work should be justified by observed opportunities rather than three overlapping subscriptions."
        ]
      ]
    ],
    "checklist": [
      "Assign a customer intent to each important page.",
      "Define separate search and AI visibility metrics.",
      "Prioritize the largest observed gap.",
      "Avoid promises of rankings or AI endorsements."
    ],
    "sources": [
      [
        "Google SEO starter guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      ],
      [
        "Google AI search optimization guide",
        "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      ]
    ]
  },
  {
    "slug": "improve-chatgpt-gemini-visibility",
    "category": "AI search",
    "title": "How to improve your business visibility in ChatGPT and Gemini",
    "description": "A repeatable workflow for testing AI search visibility, checking citations and improving the evidence available about your business.",
    "answer": "Make your business easier to research by publishing accurate, publicly accessible information, strengthening credible external references and testing how AI search systems describe your company. No submission or markup guarantees a ChatGPT or Gemini recommendation.",
    "services": [
      "geo-services",
      "aeo-services",
      "seo-geo-audit"
    ],
    "related": [
      "generative-engine-optimization-ethiopia",
      "seo-vs-geo-vs-aeo"
    ],
    "sections": [
      [
        "Separate recognition from recommendation",
        [
          "Run a branded question such as What services does [company] provide? Then run a non-branded question such as Which companies offer website development in Ethiopia? A correct branded answer establishes recognition, not independent recommendation.",
          "Test in fresh conversations with web search enabled where available. Record the exact wording and platform settings so you can compare future runs without carrying context from your previous questions."
        ]
      ],
      [
        "Inspect the sources",
        [
          "If an answer describes services you no longer offer, inspect the cited URLs and compare their published information against the current site. The source might be outdated, irrelevant or incomplete. Correct pages and profiles you control; request legitimate corrections from other publishers where appropriate.",
          "When citations are absent, mark the source as unknown rather than guessing which website supplied the information."
        ]
      ],
      [
        "Check crawler access and publishing quality",
        [
          "OpenAI's search guidance explains that publisher access for OAI-SearchBot matters for search eligibility. Check your host and CDN rules as well as robots.txt. Other platforms have different discovery systems and policies.",
          "Publish actual service details, project methods, limitations, public contact information and useful answers. External profiles and real client references can corroborate facts, but invented reviews or claims damage trust."
        ]
      ],
      [
        "Track outcomes consistently",
        [
          "Use a spreadsheet with columns for test date, platform, query, brand mentioned, cited URLs, answer accuracy and other providers. Compare the same query set regularly instead of repeatedly asking until a favorable response appears.",
          "Also track website inquiries and search performance. Bing's AI Performance report can provide citation information for supported Microsoft experiences; it is not a report of every ChatGPT or Gemini answer."
        ]
      ]
    ],
    "checklist": [
      "Run branded and non-branded queries separately.",
      "Record citations and answer accuracy.",
      "Check intended crawler access.",
      "Publish verified evidence and repeat tests."
    ],
    "sources": [
      [
        "OpenAI: searching the web with ChatGPT",
        "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt"
      ],
      [
        "Google: generative AI search optimization",
        "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      ],
      [
        "Bing AI Performance",
        "https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c"
      ]
    ]
  },
  {
    "slug": "seo-cost-ethiopia",
    "category": "Buying guides",
    "title": "How much does SEO cost in Ethiopia? A guide to comparing quotes",
    "description": "Understand SEO pricing factors, one-time audits, implementation costs and ongoing work before hiring an SEO company in Ethiopia.",
    "answer": "SEO pricing in Ethiopia depends on the size and condition of the website, the work required, the competitive market and whether ongoing content and monitoring are included. Compare the scope and deliverables of each quote, not just its monthly fee. Hyaw does not publish a fixed market price without a defined scope.",
    "services": [
      "seo-services",
      "seo-geo-audit"
    ],
    "related": [
      "seo-vs-geo-vs-aeo",
      "website-development-cost-ethiopia"
    ],
    "sections": [
      [
        "What a useful quote should include",
        [
          "A technical audit should state which pages and systems will be reviewed and how findings will be reported. Implementation should specify which problems the provider will fix, who owns code changes and what acceptance checks are included.",
          "For content work, agree on the types of pages, research, review process and publication responsibilities. Avoid comparing a quote for a single audit against another that includes months of writing and development."
        ]
      ],
      [
        "One-time implementation versus monthly service",
        [
          "A one-time engagement may be appropriate for repairing redirects, metadata, sitemaps, indexing problems or an initial content structure. Ongoing service makes sense when there are actual recurring tasks, such as updating content, monitoring search queries or testing visibility.",
          "Ask what work is delivered every month and what data you will receive. A recurring invoice should correspond to an identifiable service, not a promise that rankings will be maintained."
        ]
      ],
      [
        "An illustrative budget calculation",
        [
          "Suppose an audit takes 8 hours, implementation takes 20 hours and content review takes 12 hours. At a hypothetical agreed rate of 800 ETB per hour, the 40 hours would cost 32,000 ETB before any other charges. This is arithmetic for comparing scope, not a Hyaw quote, observed Ethiopian market rate or recommended price.",
          "A real estimate should itemize labor, any third-party costs, taxes if applicable, and the scope of subsequent maintenance. Discuss payment milestones and what happens if additional work is discovered."
        ]
      ],
      [
        "Evaluate outcomes and ownership",
        [
          "Ask for a baseline from Search Console, documented implementation and a report explaining which metrics improved or remain uncertain. You should retain appropriate access to your domain, analytics and website.",
          "Reject guarantees of first-place rankings or fixed revenue increases without evidence. SEO can improve a site's ability to compete, but independent ranking systems and customer decisions determine outcomes."
        ]
      ]
    ],
    "checklist": [
      "Request an itemized audit and implementation scope.",
      "Separate recurring work from one-time fixes.",
      "Clarify ETB pricing, taxes and third-party fees.",
      "Agree on reporting, access and acceptance criteria."
    ],
    "sources": [
      [
        "Google SEO starter guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      ]
    ]
  },
  {
    "slug": "website-development-cost-ethiopia",
    "category": "Buying guides",
    "title": "Website development cost in Ethiopia: how to plan your budget",
    "description": "Compare corporate websites, e-commerce projects and custom web applications by scope, recurring costs, ownership and launch requirements.",
    "answer": "Website development cost depends on page types, design complexity, content, integrations, administrative features, testing and support. In Ethiopia, ask for an itemized quote in ETB or a clearly agreed currency, with domain, hosting and ongoing fees identified separately.",
    "services": [
      "website-development",
      "ecommerce-development",
      "website-maintenance"
    ],
    "related": [
      "seo-cost-ethiopia",
      "business-automation-ai-ethiopia"
    ],
    "sections": [
      [
        "Decide which kind of website you need",
        [
          "A corporate website typically explains the business, services, work and contact information. A catalog adds structured product data, filtering and administration. An e-commerce project also needs order states, payment and fulfillment requirements. A custom web application adds business rules and user permissions.",
          "These are different project scopes. Counting pages alone will not capture the cost of authentication, data management, integrations or ongoing operational support."
        ]
      ],
      [
        "Estimate design, engineering and launch separately",
        [
          "For comparison, imagine a corporate website requiring 15 hours of design, 35 hours of development and 10 hours of testing and launch. At an illustrative 800 ETB per hour, the 60 hours would total 48,000 ETB before other costs. This is a hypothetical planning example, not a verified local market average or Hyaw price.",
          "Ask which content and photographs you must supply, which revisions are included and how integration costs are estimated. A quote should explain how new requirements change the budget."
        ]
      ],
      [
        "Account for ongoing costs and ownership",
        [
          "Separate domain renewal, hosting, paid services, maintenance and content changes from initial development. If a provider uses a foreign-currency service, clarify how exchange-rate changes affect the agreement. Keep control of business-owned accounts and specify who manages deployments.",
          "Agree on source code access, backup arrangements, licensing and the handover process. The cheapest initial build may be a poor choice if every later change requires replacing the system."
        ]
      ],
      [
        "Make the launch testable",
        [
          "Define acceptance criteria for mobile layouts, forms, content management, accessibility, page metadata and performance. Test on devices and connectivity conditions relevant to your customers.",
          "Next.js is one possible implementation when static HTML and structured routing are appropriate. Security and reliability still depend on design and testing, regardless of the framework. OWASP ASVS provides a useful reference for web application security requirements."
        ]
      ]
    ],
    "checklist": [
      "List page types, roles and required integrations.",
      "Confirm who supplies content and designs.",
      "Compare initial and recurring costs separately.",
      "Define ownership and launch acceptance checks."
    ],
    "sources": [
      [
        "Next.js production checklist",
        "https://nextjs.org/docs/app/guides/production-checklist"
      ],
      [
        "OWASP Application Security Verification Standard",
        "https://owasp.org/projects/asvs"
      ]
    ]
  },
  {
    "slug": "business-automation-ai-ethiopia",
    "category": "Business technology",
    "title": "Business automation and AI in Ethiopia: where to start",
    "description": "Identify repetitive workflows, estimate automation value and decide when rules-based software or AI is the right approach.",
    "answer": "Start with a repetitive, measurable business task rather than selecting an AI tool first. Map the workflow, define who approves decisions, measure the current effort and test a small improvement before expanding automation.",
    "services": [
      "workflow-automation",
      "ai-solutions",
      "custom-business-software"
    ],
    "related": [
      "website-development-cost-ethiopia",
      "seo-vs-geo-vs-aeo"
    ],
    "sections": [
      [
        "Find a process worth improving",
        [
          "Interview the people doing the work and record where tasks are delayed, repeated or entered into multiple systems. Candidate processes include inquiry follow-up, inventory updates, approval routing and weekly reporting.",
          "Choose a workflow with an identifiable owner, repeatable steps and a clear baseline. Do not automate a broken process without addressing its unnecessary steps."
        ]
      ],
      [
        "Estimate the value using a simple example",
        [
          "Imagine five employees each spending 30 minutes a day copying data between systems. Over 22 workdays this is 55 hours per month. If automation removes 40 of those hours after allowing for human checks, the gross time saving is 40 hours.",
          "At a hypothetical internal labor cost of 200 ETB per hour, that represents 8,000 ETB in monthly time value before software, hosting and maintenance costs. These are illustrative assumptions, not promised cash savings. The actual benefit depends on how the freed time is used."
        ]
      ],
      [
        "Decide whether AI is necessary",
        [
          "Use deterministic software for fixed calculations, routing rules and validation. AI may be appropriate for tasks involving variable text or searching approved knowledge, but its outputs require evaluation and safeguards.",
          "A support assistant, for instance, can suggest answers from approved policies while forwarding unusual or sensitive questions to a human. Do not grant broad access to confidential records or allow irreversible actions without appropriate authorization."
        ]
      ],
      [
        "Run a small pilot and compare the results",
        [
          "Define successful completion, exception handling, access permissions and a rollback procedure. Measure time per task, error rates, completion rates and the number of human interventions before and after the pilot.",
          "NIST's AI risk management resources offer a reference for evaluating and managing AI risks. Scale only when the workflow demonstrates value and the business can maintain it."
        ]
      ]
    ],
    "checklist": [
      "Select one repeatable process and its owner.",
      "Measure existing time, errors and exceptions.",
      "Choose rules or AI based on the task.",
      "Pilot with appropriate permissions and human review."
    ],
    "sources": [
      [
        "NIST AI Risk Management Framework",
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ],
      [
        "OWASP application security requirements",
        "https://owasp.org/projects/asvs"
      ]
    ]
  },
  {
    "slug": "google-business-profile-ethiopia",
    "category": "Local search",
    "title": "Google Business Profile in Ethiopia: setup and local SEO checklist",
    "description": "Learn how eligible Ethiopian businesses can establish an accurate Google Business Profile and improve local discoverability responsibly.",
    "answer": "An eligible business can create or claim a Google Business Profile, use its real business name and contact details, choose accurate categories, complete the available verification process and maintain correct information. Online-only businesses without in-person customer contact generally do not qualify.",
    "services": [
      "local-seo",
      "seo-services"
    ],
    "related": [
      "generative-engine-optimization-ethiopia",
      "seo-cost-ethiopia"
    ],
    "sections": [
      [
        "Check eligibility before registering",
        [
          "Google's business representation guidelines distinguish customer-facing premises and businesses that travel to customers. Use a real eligible location or service area as appropriate. Do not use a virtual office, fabricated address or keyword-stuffed business name to gain visibility.",
          "If your company only provides remote services, review the eligibility rules before creating a profile. A website and Search Console registration are separate from Business Profile eligibility."
        ]
      ],
      [
        "Create or claim the correct listing",
        [
          "Check Google Maps for an existing listing before creating a new one. Sign in with an account controlled by the business and follow the claim or creation process. Select the most accurate available primary category and only relevant additional categories.",
          "Use your public business phone, canonical website address, real opening hours and appropriate address or service area. Verification methods are determined by Google and may vary; a submitted profile is not necessarily verified or public."
        ]
      ],
      [
        "Make the profile useful to customers",
        [
          "Add accurate service descriptions and genuine photos where appropriate. Keep opening hours current, especially during holidays. Link customers to relevant pages explaining services, bookings or inquiries.",
          "Request honest feedback from actual customers without incentives or selective pressure. Respond professionally, and never disclose private customer information in public replies."
        ]
      ],
      [
        "Measure local discovery",
        [
          "Compare profile interactions, website visits and actual inquiries where measurement is available. Google describes local results in terms of relevance, distance and prominence; no agency can buy or guarantee a particular organic local position.",
          "Keep your website and other genuine listings consistent. If your location or services change, update them rather than creating duplicate listings."
        ]
      ]
    ],
    "checklist": [
      "Confirm eligibility and existing listings.",
      "Use accurate name, category and contact details.",
      "Complete verification and check public visibility.",
      "Maintain real hours, photos and authentic reviews."
    ],
    "sources": [
      [
        "Google Business Profile representation guidelines",
        "https://support.google.com/business/answer/3038177"
      ],
      [
        "Google: improve local ranking",
        "https://support.google.com/business/answer/7091"
      ]
    ]
  }
];
