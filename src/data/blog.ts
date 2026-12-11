export type BlogSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type BlogPost = {
  slug: string; title: string; description: string; excerpt: string; category: string;
  published: string; displayDate: string; author: string; readingTime: string; featured?: boolean;
  color: string; icon: string; image?: string; imageAlt?: string; sections: BlogSection[];
};

const placeholderAuthor = 'YOUR NAME'; // PLACEHOLDER: update in site config and article data

export const blogPosts: BlogPost[] = [
  {
    slug: 'practical-ai-marketing-small-business',
    title: 'A Practical Guide to AI Marketing for Small Businesses',
    description: 'Learn where AI can genuinely improve small-business marketing—and where human judgment still matters most.',
    excerpt: 'A clear framework for using AI to save time, strengthen decisions, and create more consistent marketing without losing the human perspective.',
    category: 'AI Marketing', published: '2026-11-24', displayDate: 'November 24, 2026', author: placeholderAuthor, readingTime: '8 min read', featured: true, color: 'violet', icon: 'spark', image: '/digital-madhu-planning.jpg', imageAlt: 'Digital Madhu planning a marketing strategy at her desk',
    sections: [
      { heading: 'Start with the business problem, not the tool', paragraphs: ['AI is most useful when it removes a real constraint. Begin by naming the problem: slow research, inconsistent follow-up, unclear reporting, or too much time spent adapting one idea across channels. A precise problem makes it easier to choose a responsible tool and judge whether it is helping.'] },
      { heading: 'Four practical places to begin', paragraphs: ['Small businesses can use AI to support high-value work without rebuilding their entire marketing system. Start with a low-risk workflow, keep a human review step, and compare the output with your normal standard.'], bullets: ['Summarize customer questions from sales notes and enquiries', 'Create first-draft campaign variations for human editing', 'Organize keyword, competitor, or audience research', 'Draft follow-up sequences that are reviewed for accuracy and tone'] },
      { heading: 'Keep strategy and judgment human-led', paragraphs: ['AI does not know your customers the way your team does. It can produce confident but inaccurate material, miss cultural context, and repeat weak assumptions. A useful workflow defines the source information, the review owner, privacy boundaries, and the decision that a person must make.'] },
      { heading: 'Measure saved time and better decisions', paragraphs: ['Track whether the workflow reduces turnaround time, improves consistency, or helps the team act on useful information. Do not count more content as success if it does not improve customer understanding or business outcomes.'] },
      { heading: 'Build a connected system gradually', paragraphs: ['Once one workflow is reliable, connect it to the wider journey. Research can inform ads, landing pages, email follow-up, and sales conversations. The goal is not to add AI everywhere; it is to create a more useful, measurable marketing system.'] },
    ],
  },
  {
    slug: 'qualified-lead-generation-strategy', title: 'How to Build a Lead Generation Strategy Around Quality',
    description: 'A practical approach to attracting and qualifying leads that are more likely to become customers.',
    excerpt: 'Why fit, intent, offers, forms, and follow-up matter more than simply collecting more names.',
    category: 'Lead Generation', published: '2026-11-10', displayDate: 'November 10, 2026', author: placeholderAuthor, readingTime: '7 min read', color: 'teal', icon: 'magnet',
    sections: [
      { heading: 'Define a useful lead before launching', paragraphs: ['A lead is valuable only when there is a credible match between the person, the problem, and your offer. Document service area, need, buying context, and disqualifying factors so your marketing and sales teams use the same definition.'] },
      { heading: 'Match the offer to intent', paragraphs: ['A broad awareness visitor may value a checklist or guide. A person actively comparing providers may prefer an assessment or consultation. The offer should make the next step feel proportionate to the visitor’s readiness.'] },
      { heading: 'Use forms to add context, not friction', paragraphs: ['Ask only for information you will use. A few purposeful qualification questions can improve follow-up, but long forms can suppress response. Test the balance against lead quality and sales usefulness.'] },
      { heading: 'Design follow-up before acquisition', paragraphs: ['Decide who responds, how quickly, what the prospect receives, and how progress is tracked before buying traffic. Acquisition without follow-up creates expensive leakage.'] },
    ],
  },
  {
    slug: 'meta-ads-testing-without-wasting-budget', title: 'How to Test Meta Ads Without Losing Sight of the Goal',
    description: 'A disciplined approach to testing audiences, offers, creative, and landing experiences.',
    excerpt: 'Use focused tests and meaningful signals to learn what improves the path to a qualified enquiry.',
    category: 'Meta Ads', published: '2026-10-28', displayDate: 'October 28, 2026', author: placeholderAuthor, readingTime: '6 min read', color: 'blue', icon: 'target',
    sections: [
      { heading: 'Choose one important question', paragraphs: ['A useful test answers a decision. Instead of changing the audience, creative, offer, and form together, isolate the question that matters most and define what evidence would change your next step.'] },
      { heading: 'Judge the whole journey', paragraphs: ['A low click cost can still create poor leads. Review ad engagement alongside landing-page behavior, qualification, response rates, and sales feedback to understand business value.'] },
      { heading: 'Give tests enough room to teach you', paragraphs: ['Avoid reacting to every daily fluctuation. Set a responsible budget, review cadence, and stopping rule that reflect volume and risk. Document what you learned so the next campaign begins smarter.'] },
    ],
  },
  {
    slug: 'welcome-email-sequence', title: 'What a Useful Welcome Email Sequence Should Do',
    description: 'Plan a welcome sequence that sets expectations, builds trust, and guides the next step.',
    excerpt: 'A simple structure for turning a new subscriber’s attention into a useful customer relationship.',
    category: 'Email Marketing', published: '2026-10-12', displayDate: 'October 12, 2026', author: placeholderAuthor, readingTime: '5 min read', color: 'rose', icon: 'mail',
    sections: [
      { heading: 'Deliver the promised value first', paragraphs: ['If someone joined for a guide, offer, or update, make it easy to access immediately. Confirm what they will receive next and how often you expect to write.'] },
      { heading: 'Answer the questions behind the enquiry', paragraphs: ['Use the sequence to clarify the problem, explain your point of view, address common concerns, and introduce proof where you have permission to use it.'] },
      { heading: 'Offer a proportionate next step', paragraphs: ['A useful call to action might be reading a guide, replying with a question, viewing a service, or booking a consultation. Match the ask to the relationship.'] },
    ],
  },
  {
    slug: 'seo-priorities-small-business', title: 'SEO Priorities for a Small Business Website',
    description: 'Focus limited SEO resources on discoverability, useful pages, local relevance, and measurement.',
    excerpt: 'A practical order of operations for building relevant organic visibility over time.',
    category: 'SEO', published: '2026-09-30', displayDate: 'September 30, 2026', author: placeholderAuthor, readingTime: '7 min read', color: 'amber', icon: 'search',
    sections: [
      { heading: 'Make every important page purposeful', paragraphs: ['Each core page should serve a clear customer need and search intent. Strong service pages explain the problem, the solution, who it is for, relevant details, and the next step.'] },
      { heading: 'Fix obstacles before multiplying content', paragraphs: ['Check indexability, mobile usability, internal links, page speed, titles, headings, and duplicate or thin pages. Technical basics help useful content perform as intended.'] },
      { heading: 'Use customer language', paragraphs: ['Sales calls, enquiries, support questions, and local phrasing reveal how people describe their needs. Use that evidence to shape pages naturally rather than forcing keywords.'] },
    ],
  },
  {
    slug: 'landing-page-conversion-essentials', title: 'Seven Essentials of a Conversion-Focused Landing Page',
    description: 'Improve message clarity, relevance, trust, usability, and measurement on campaign landing pages.',
    excerpt: 'The page elements that help campaign visitors understand the offer and take a confident next step.',
    category: 'Websites', published: '2026-09-14', displayDate: 'September 14, 2026', author: placeholderAuthor, readingTime: '6 min read', color: 'cyan', icon: 'layout',
    sections: [
      { heading: 'Continue the promise from the campaign', paragraphs: ['The headline, offer, and visual context should feel like a natural continuation of the ad, email, or search result. Relevance reduces confusion and helps visitors evaluate the offer quickly.'] },
      { heading: 'Make the decision easy to understand', paragraphs: ['Explain the outcome, who the offer is for, what happens next, and what information the form requires. Use genuine proof only when you have permission and context.'] },
      { heading: 'Remove mobile friction', paragraphs: ['Use readable type, comfortable spacing, short forms, clear error messages, and touch-friendly controls. Test the page on a real phone before sending traffic.'] },
    ],
  },
  {
    slug: 'integrated-marketing-customer-journey', title: 'Plan Marketing Around the Customer Journey, Not the Channel',
    description: 'Connect paid media, search, email, website conversion, and sales follow-up around customer needs.',
    excerpt: 'A customer-journey view can reveal gaps that channel-by-channel reporting misses.',
    category: 'Strategy', published: '2026-08-26', displayDate: 'August 26, 2026', author: placeholderAuthor, readingTime: '8 min read', color: 'violet', icon: 'layers',
    sections: [
      { heading: 'Give each channel a role', paragraphs: ['Some channels create awareness, others capture existing demand, build trust, or support follow-up. Define the role before deciding the budget or success measure.'] },
      { heading: 'Find the handoff gaps', paragraphs: ['Review what happens between click and page, form and response, sale and onboarding, and first purchase and return. Many growth constraints live between team or channel boundaries.'] },
      { heading: 'Use one learning agenda', paragraphs: ['Share customer objections, search terms, ad feedback, email engagement, and sales outcomes across the system. Learning compounds when every channel contributes to a common view.'] },
    ],
  },
];

export const blogCategories = ['All', ...new Set(blogPosts.map((post) => post.category))];
export const getBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug);
