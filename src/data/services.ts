export type Service = {
  slug: string;
  shortName: string;
  name: string;
  eyebrow: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  icon: string;
  summary: string;
  intro: string;
  problems: string[];
  included: string[];
  benefits: string[];
  process: { title: string; text: string }[];
  suitableFor: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

const standardProcess = [
  { title: 'Discover', text: 'We clarify your goals, audience, current performance, constraints, and most valuable opportunities.' },
  { title: 'Plan', text: 'I shape a practical strategy around your priorities, resources, and customer journey.' },
  { title: 'Build', text: 'Campaigns, assets, tracking, and workflows are prepared with clear ownership and launch criteria.' },
  { title: 'Improve', text: 'We review meaningful signals, learn from real behavior, and make focused improvements over time.' },
];

export const services: Service[] = [
  {
    slug: 'meta-ads', shortName: 'Meta Ads', name: 'Meta Ads', icon: 'target', eyebrow: 'Facebook & Instagram advertising',
    headline: 'Reach the right people and turn attention into qualified opportunities',
    metaTitle: 'Meta Ads Management for Qualified Leads',
    metaDescription: 'Strategic Facebook and Instagram advertising for SMBs, including audience research, setup, retargeting, tracking, testing, and reporting.',
    summary: 'Focused Facebook and Instagram campaigns designed to reduce wasted spend and create a clearer path from scroll to enquiry.',
    intro: 'Meta advertising can create demand quickly, but only when the audience, offer, creative, follow-up, and measurement work together. I build campaigns around business outcomes—not vanity metrics—and improve them through disciplined testing.',
    problems: ['Ads reach people who are unlikely to buy', 'Cost per lead is unpredictable or difficult to explain', 'Creative and messaging do not match customer needs', 'Tracking is incomplete, so decisions rely on guesswork', 'Warm prospects are not retargeted or followed up effectively'],
    included: ['Audience and competitor research', 'Campaign and offer strategy', 'Facebook and Instagram campaign setup', 'Ad copy and creative direction', 'Lead-generation campaigns', 'Retargeting structure', 'Conversion tracking recommendations', 'Testing and optimization plan', 'Plain-language performance reporting'],
    benefits: ['More relevant audience reach', 'Less avoidable budget waste', 'A stronger path from ad to enquiry', 'Better-informed campaign decisions', 'A repeatable optimization rhythm'],
    process: standardProcess,
    suitableFor: ['Businesses with a clear offer and defined service area', 'Teams ready to respond to leads promptly', 'Brands launching a focused offer or campaign', 'Businesses that want expert oversight of existing ads'],
    faqs: [
      { question: 'How much should I spend on Meta Ads?', answer: 'The right starting budget depends on your market, offer, geography, sales value, and learning goals. During the consultation, we can define a responsible test budget before scaling.' },
      { question: 'Do you create the ads?', answer: 'I provide copy and creative direction and can coordinate the required assets. The exact production scope is agreed before work begins.' },
      { question: 'Can you fix an existing campaign?', answer: 'Yes. I can audit the account, tracking, audiences, creative, offer, and follow-up journey, then prioritize the changes most likely to improve decision quality and performance.' },
      { question: 'Do you guarantee a specific return?', answer: 'No responsible marketer can guarantee an advertising result. I focus on strong fundamentals, transparent measurement, and continuous improvement.' },
    ],
    related: ['lead-generation', 'website-landing-page-design', 'email-marketing'],
  },
  {
    slug: 'email-marketing', shortName: 'Email Marketing', name: 'Email Marketing', icon: 'mail', eyebrow: 'Nurture, retention & automation',
    headline: 'Turn more subscribers and prospects into lasting customer relationships',
    metaTitle: 'Email Marketing Strategy and Automation',
    metaDescription: 'Email strategy, sequences, automation, segmentation, newsletters, and optimization that help SMBs nurture leads and encourage repeat business.',
    summary: 'Useful, timely email journeys that nurture leads, support sales, and keep your business valuable between purchases.',
    intro: 'Email works best when every message has a clear role in the customer journey. I help you build an organized system that welcomes new contacts, answers questions, supports buying decisions, and encourages customers to return.',
    problems: ['New leads receive little or no follow-up', 'Email lists grow slowly or lack clear permission', 'Campaigns feel inconsistent and overly promotional', 'Every message is sent manually', 'Performance data is available but not used to improve the program'],
    included: ['Email marketing strategy', 'Permission-based list-building plan', 'Lead magnet planning', 'Welcome email sequences', 'Lead nurture campaigns', 'Promotional campaigns', 'Newsletter planning', 'Customer segmentation', 'Email automation', 'Re-engagement campaigns', 'Performance tracking and optimization'],
    benefits: ['More consistent lead follow-up', 'Stronger trust before a sales conversation', 'Better repeat-purchase opportunities', 'Less manual work through automation', 'More relevant communication by segment'],
    process: standardProcess,
    suitableFor: ['Businesses collecting leads but not nurturing them', 'Service firms with a considered buying cycle', 'E-commerce brands seeking stronger retention', 'Teams ready to build a permission-based audience'],
    faqs: [
      { question: 'Which email platform should I use?', answer: 'The best platform depends on your business model, list size, automation needs, integrations, and budget. I can recommend practical options after reviewing your workflow.' },
      { question: 'Can you write the email sequence?', answer: 'Yes. Strategy, structure, and copy can be included. We will agree the number of emails, approval process, and brand inputs before production.' },
      { question: 'Can you help grow my list?', answer: 'Yes. We can plan lead magnets, landing pages, forms, and acquisition campaigns that build a relevant, permission-based list.' },
      { question: 'Will automation make my emails feel impersonal?', answer: 'Not when it is designed well. Useful segmentation, thoughtful timing, and natural copy can make automated communication more relevant, not less human.' },
    ],
    related: ['lead-generation', 'integrated-digital-marketing', 'website-landing-page-design'],
  },
  {
    slug: 'search-engine-optimization', shortName: 'SEO', name: 'Search Engine Optimization', icon: 'search', eyebrow: 'Organic visibility & search demand',
    headline: 'Make it easier for the right customers to find your business',
    metaTitle: 'Search Engine Optimization Services for SMBs',
    metaDescription: 'Practical SEO audits, keyword research, on-page improvements, local SEO, content optimization, and monitoring for sustainable search visibility.',
    summary: 'Practical search improvements that help your most useful pages earn relevant visibility and long-term opportunities.',
    intro: 'Search Engine Optimization helps your business become easier to discover when potential customers are actively looking for answers, services, or products. My SEO approach connects technical foundations, useful content, and commercial priorities without chasing shortcuts.',
    problems: ['Important services are difficult to find in search', 'The website targets broad topics instead of buyer intent', 'Pages compete with one another or lack a clear purpose', 'Technical issues make content harder to crawl or use', 'There is no practical way to prioritize SEO work'],
    included: ['SEO audit', 'Keyword and search-intent research', 'Competitor research', 'On-page SEO', 'Technical SEO recommendations', 'Content optimization', 'Local SEO guidance', 'Internal linking plan', 'Search performance monitoring', 'Reporting and continuous improvement'],
    benefits: ['More relevant organic visibility', 'Stronger alignment with customer questions', 'Better-organized website content', 'Long-term traffic opportunities', 'Clearer SEO priorities and measurement'],
    process: standardProcess,
    suitableFor: ['Established businesses building durable visibility', 'Local businesses serving defined areas', 'Websites with useful content but weak search structure', 'Teams prepared to improve content consistently'],
    faqs: [
      { question: 'How long does SEO take?', answer: 'SEO is a long-term channel. Timing varies by competition, website history, resources, and the changes required. Early technical or content improvements can be implemented quickly, while meaningful growth usually develops over time.' },
      { question: 'Do you guarantee first-place rankings?', answer: 'No. Rankings are controlled by search engines and change continuously. I focus on relevant visibility, useful content, sound technical foundations, and measurable business opportunities.' },
      { question: 'Can you help with local SEO?', answer: 'Yes. Local intent, service-area pages, profile consistency, reviews strategy, and location-relevant content can be included where appropriate.' },
      { question: 'Will I need new content?', answer: 'Possibly. The audit may show opportunities to improve existing pages, create missing service content, or answer valuable customer questions. Recommendations are prioritized by business relevance.' },
    ],
    related: ['website-landing-page-design', 'integrated-digital-marketing', 'lead-generation'],
  },
  {
    slug: 'integrated-digital-marketing', shortName: 'Integrated Marketing', name: 'Integrated Digital Marketing', icon: 'layers', eyebrow: 'One connected growth system',
    headline: 'Connect your channels into one measurable marketing system',
    metaTitle: 'Integrated Digital Marketing Strategy',
    metaDescription: 'A coordinated digital marketing system connecting paid media, SEO, email, lead generation, website conversion, analytics, and optimization.',
    summary: 'A coordinated growth plan that aligns channels, messaging, customer journeys, budgets, and measurement.',
    intro: 'Marketing is more effective when every channel supports the same customer journey. I create an integrated strategy so advertising, search, email, lead generation, your website, and measurement work together instead of competing for attention and budget.',
    problems: ['Marketing activities happen without a shared plan', 'Customers receive inconsistent messages across channels', 'Leads fall between acquisition and follow-up', 'Budget decisions are made without complete context', 'Reports show activity but not the wider customer journey'],
    included: ['Business and market analysis', 'Audience research', 'Customer journey planning', 'Channel strategy', 'Paid advertising plan', 'SEO and content priorities', 'Email marketing and automation', 'Lead generation system', 'Website conversion optimization', 'Analytics and reporting framework', 'Continuous testing and improvement'],
    benefits: ['Consistent customer experience', 'Clearer channel roles and priorities', 'More efficient use of budget', 'Stronger lead follow-up', 'A shared view of performance and next actions'],
    process: standardProcess,
    suitableFor: ['Businesses using several disconnected channels', 'Teams entering a new growth stage', 'Owners who need a practical marketing roadmap', 'Businesses seeking ongoing strategic leadership'],
    faqs: [
      { question: 'Do I need every marketing channel?', answer: 'No. Integration means choosing the right channels and defining how they support one another. Your plan should reflect your audience, goals, budget, capacity, and sales process.' },
      { question: 'Can you manage the full strategy?', answer: 'Yes, subject to scope. I can lead strategy, coordinate implementation, or work with your existing team and specialist partners.' },
      { question: 'How will performance be measured?', answer: 'We agree meaningful indicators for each stage of the customer journey—such as qualified enquiries, conversion rates, acquisition efficiency, and revenue influence—based on available data.' },
      { question: 'Can we start with one priority?', answer: 'Absolutely. A phased roadmap often produces better execution. We can address the highest-value constraint first while designing for future integration.' },
    ],
    related: ['meta-ads', 'email-marketing', 'search-engine-optimization'],
  },
  {
    slug: 'lead-generation', shortName: 'Lead Generation', name: 'Lead Generation', icon: 'magnet', eyebrow: 'Qualified pipeline opportunities',
    headline: 'Build a lead system focused on fit—not just form fills',
    metaTitle: 'Qualified Lead Generation Systems',
    metaDescription: 'Lead generation strategy, offers, funnels, landing pages, forms, qualification, email follow-up, tracking, and optimization for SMBs.',
    summary: 'A connected funnel that attracts, captures, qualifies, and follows up with people who are more likely to become customers.',
    intro: 'More contacts do not automatically create more sales. I design lead-generation systems around customer fit, clear offers, conversion-focused journeys, and timely follow-up so your team can focus on the opportunities that matter.',
    problems: ['Traffic does not turn into enquiries', 'Leads are too broad, unqualified, or hard to contact', 'Offers are unclear or weakly matched to customer intent', 'Forms create friction or collect the wrong information', 'Follow-up is slow, inconsistent, or disconnected from the campaign'],
    included: ['Ideal customer profile development', 'Audience research', 'Lead magnet and offer strategy', 'Advertising funnels', 'Landing page planning', 'Lead capture forms', 'Email follow-up sequences', 'Lead qualification criteria', 'CRM integration readiness', 'Conversion tracking', 'Funnel analysis and optimization'],
    benefits: ['Better-fit sales opportunities', 'Clearer qualification before handoff', 'Faster, more consistent follow-up', 'More useful funnel data', 'A system that can improve with learning'],
    process: standardProcess,
    suitableFor: ['Service businesses with an active sales process', 'Teams receiving traffic but too few enquiries', 'Businesses launching a consultation, assessment, or lead magnet', 'Sales teams that need clearer lead context'],
    faqs: [
      { question: 'What makes a lead qualified?', answer: 'Qualification should reflect your offer, service area, buying need, readiness, budget signals, and any operational constraints. We define practical criteria for your business before launching.' },
      { question: 'Do you provide a list of leads?', answer: 'This service builds an ethical inbound acquisition system. It does not involve buying unverified contact lists or sending unsolicited bulk outreach.' },
      { question: 'Can you connect the funnel to my CRM?', answer: 'I can prepare the form fields, process, and integration requirements. Implementation depends on your CRM and available access or connector support.' },
      { question: 'What if my website is not converting?', answer: 'We can create a focused landing page or improve the existing journey, including messaging, proof, calls to action, forms, and mobile usability.' },
    ],
    related: ['meta-ads', 'email-marketing', 'website-landing-page-design'],
  },
  {
    slug: 'website-landing-page-design', shortName: 'Web & Landing Pages', name: 'Website and Landing Page Design', icon: 'layout', eyebrow: 'Conversion-focused digital experiences',
    headline: 'Turn more website visits into meaningful next steps',
    metaTitle: 'Website and Landing Page Design for Conversion',
    metaDescription: 'Responsive websites and landing pages with clear messaging, strong calls to action, lead forms, fast performance, SEO structure, and analytics readiness.',
    summary: 'Fast, focused pages that make your value clear and help visitors confidently enquire, book, or buy.',
    intro: 'Your website should help customers understand their problem, trust your approach, and take the next step. I combine strategy, messaging structure, responsive design, and conversion principles to create pages that support real marketing goals.',
    problems: ['Visitors cannot quickly understand the offer', 'Important pages lack a clear next step', 'Mobile layouts make enquiries difficult', 'Campaign traffic lands on a generic page', 'Forms, tracking, or page speed limit conversion opportunities'],
    included: ['Website strategy', 'Responsive website design', 'Landing page design', 'Conversion-focused copy structure', 'Clear calls to action', 'Lead capture forms', 'Performance-conscious pages', 'Basic on-page SEO structure', 'Analytics readiness', 'Conversion optimization plan', 'Mobile usability review'],
    benefits: ['Clearer positioning and offers', 'More confident visitor journeys', 'Stronger campaign landing experiences', 'Better mobile usability', 'A measurable foundation for improvement'],
    process: standardProcess,
    suitableFor: ['Businesses whose website no longer reflects their value', 'Campaigns needing a dedicated landing page', 'Service providers who rely on enquiries or bookings', 'Teams preparing for paid acquisition or SEO growth'],
    faqs: [
      { question: 'Do you write the website copy?', answer: 'I can create the messaging structure and conversion-focused copy within the agreed scope. Your subject expertise and approval remain essential to accuracy.' },
      { question: 'Will the website work on mobile?', answer: 'Yes. Responsive behavior, touch targets, form usability, readability, and performance are considered throughout the design and build.' },
      { question: 'Can you improve an existing website?', answer: 'Yes. I can audit the current experience and recommend or implement focused improvements without requiring a complete rebuild when that is the better choice.' },
      { question: 'Does the service include hosting?', answer: 'Hosting and domain setup depend on the chosen platform. I will explain the recommended option and any ongoing costs before implementation.' },
    ],
    related: ['lead-generation', 'search-engine-optimization', 'integrated-digital-marketing'],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
