// Dummy insights — replace with real articles. Newest first.
const INSIGHTS = [
  {
    id: "ai-feasibility-check",
    title: "Why every operations team needs an AI feasibility check",
    date: "2026-11-02",
    category: "Strategy",
    author: "Sparkia Team",
    readTime: 6,
    theme: "p1",
    excerpt: "Most automation projects don't fail in the code. They fail because nobody measured how complex the work really was before starting.",
    body: `
      <p>Ask any operations leader about a stalled automation project and you'll hear a familiar story: the pilot looked great, the business case was approved, and then reality arrived. Exceptions multiplied, edge cases piled up, and the timeline doubled.</p>
      <p>The problem usually isn't the technology. It's that the complexity of the process was guessed rather than measured.</p>
      <h2>What a feasibility check actually measures</h2>
      <p>A good feasibility check looks at a process from three angles before any build work begins:</p>
      <ul>
        <li><strong>Decision complexity</strong> — how many judgement calls happen, and how well-defined are the rules behind them?</li>
        <li><strong>Data quality</strong> — are inputs structured, semi-structured or free-form? How often do formats change?</li>
        <li><strong>Exception rate</strong> — what share of cases fall outside the happy path, and who handles them today?</li>
      </ul>
      <h2>Turning the score into a plan</h2>
      <p>Once these factors are scored, the conversation changes. Instead of "can we automate this?", teams ask "which 70% should we automate first, and what does the remaining 30% need?" That shift alone prevents most budget overruns.</p>
      <blockquote>Measure the work before you automate it. It is the cheapest insurance an automation programme can buy.</blockquote>
      <h2>Where to start</h2>
      <p>Pick one high-volume process, map its decision points, and score it honestly. The result is a realistic estimate of effort, a clear scope, and a business case that survives contact with reality.</p>
    `
  },
  {
    id: "document-workflows-for-ai-agents",
    title: "Five document workflows ready for AI agents today",
    date: "2026-10-18",
    category: "Document AI",
    author: "Priya Nair",
    readTime: 5,
    theme: "p2",
    excerpt: "Invoices, purchase orders, contracts and more — the document processes where AI agents deliver value fastest.",
    body: `
      <p>Documents remain the backbone of how businesses transact. The good news: modern AI agents can now read, validate and act on them with accuracy that rivals experienced staff.</p>
      <h2>1. Accounts payable invoices</h2>
      <p>High volume, clear rules and measurable savings. Agents extract line items, match them to purchase orders and route only true exceptions to a person.</p>
      <h2>2. Purchase order intake</h2>
      <p>Orders arrive by email, portal and PDF in dozens of layouts. An agent normalises them into your ERP format in seconds.</p>
      <h2>3. Contract review triage</h2>
      <p>Agents flag non-standard clauses, missing terms and renewal dates, so legal teams focus on what actually needs their attention.</p>
      <h2>4. Customer onboarding (KYC)</h2>
      <p>Identity documents, proof of address and company records can be checked against policy automatically, cutting onboarding from days to hours.</p>
      <h2>5. Logistics paperwork</h2>
      <p>Bills of lading, delivery notes and customs forms are repetitive and error-prone — an ideal fit for document intelligence.</p>
      <blockquote>Start where volume is high and rules are clear. Success there funds everything that follows.</blockquote>
    `
  },
  {
    id: "guardrails-first",
    title: "Guardrails first: running AI decisions you can explain",
    date: "2026-10-04",
    category: "Governance",
    author: "Rahul Verma",
    readTime: 7,
    theme: "p3",
    excerpt: "Autonomy without accountability is a risk. Here's how to design AI agents whose every decision can be traced and defended.",
    body: `
      <p>As AI agents move from suggesting actions to taking them, one question matters more than any other: can you explain why the system did what it did?</p>
      <h2>Define the boundaries up front</h2>
      <p>Every agent should operate inside explicit limits — approval thresholds, allowed actions and escalation rules. These guardrails are business policy, written down and enforced by the system.</p>
      <h2>Log the reasoning, not just the result</h2>
      <p>An audit trail that records "invoice approved" is not enough. Record the inputs, the rules applied and the confidence level for each decision. That's what auditors and leaders need.</p>
      <h2>Keep humans in the right loop</h2>
      <ul>
        <li>Low-risk, high-confidence decisions run automatically.</li>
        <li>Medium-risk decisions are executed but flagged for review.</li>
        <li>High-risk or low-confidence cases go to a person before anything happens.</li>
      </ul>
      <blockquote>Trust in AI is earned one explainable decision at a time.</blockquote>
      <p>Designed this way, governance stops being a brake on automation and becomes the reason leadership is comfortable scaling it.</p>
    `
  },
  {
    id: "ai-agents-retail-2026",
    title: "How retailers are using AI agents to protect margins",
    date: "2026-09-20",
    category: "Industry",
    author: "Sparkia Team",
    readTime: 4,
    theme: "p4",
    excerpt: "From pricing to returns, retail teams are putting AI agents to work where margins are won and lost every day.",
    body: `
      <p>Retail margins are thin and pressure is constant. AI agents give retail teams a way to respond faster without adding headcount.</p>
      <h2>Returns processing</h2>
      <p>Agents assess return reasons, check policy and approve refunds or flag fraud patterns — in minutes rather than days.</p>
      <h2>Supplier reconciliation</h2>
      <p>Mismatched deliveries and invoices are found and resolved automatically, recovering money that previously slipped through.</p>
      <h2>Inventory signals</h2>
      <p>Agents watch stock levels, sales velocity and supplier lead times, then raise replenishment orders within agreed limits.</p>
      <blockquote>The retailers pulling ahead are not the ones with the most data — they're the ones acting on it fastest.</blockquote>
    `
  },
  {
    id: "automation-coe-playbook",
    title: "Building an automation centre of excellence that scales",
    date: "2026-09-05",
    category: "Strategy",
    author: "Anjali Mehta",
    readTime: 8,
    theme: "p5",
    excerpt: "A practical playbook for turning scattered automation pilots into a consistent, company-wide capability.",
    body: `
      <p>Many organisations have a handful of successful automations and no clear way to grow them. A centre of excellence (CoE) changes that.</p>
      <h2>Start with a shared intake</h2>
      <p>Give every team a single place to propose processes. Score each idea for complexity and value so the pipeline is ranked, not first-come-first-served.</p>
      <h2>Standardise the build</h2>
      <p>Reusable components, naming standards and testing checklists cut delivery time and make solutions easier to support.</p>
      <h2>Measure what leadership cares about</h2>
      <ul>
        <li>Hours returned to the business</li>
        <li>Cost per transaction before and after</li>
        <li>Error and exception rates</li>
      </ul>
      <blockquote>A CoE is less about technology and more about making good automation the default way of working.</blockquote>
    `
  },
  {
    id: "forward-deployed-engineers",
    title: "What a forward-deployed engineer brings to your AI project",
    date: "2026-08-22",
    category: "Teams",
    author: "Sparkia Team",
    readTime: 5,
    theme: "p6",
    excerpt: "Why embedding engineers directly with business teams is becoming the fastest route from AI idea to production.",
    body: `
      <p>The gap between an AI demo and a production system is usually filled with context: how the business really works, where the data lives and which exceptions matter.</p>
      <h2>Engineers who sit with the business</h2>
      <p>Forward-deployed engineers work alongside the people who run the process. They see the edge cases first-hand and build for them from day one.</p>
      <h2>Faster feedback, fewer surprises</h2>
      <p>Instead of long requirement documents, changes are tested with real users in days. Problems surface early, when they're cheap to fix.</p>
      <blockquote>Put the builders next to the work, and the work gets built right.</blockquote>
      <p>At Sparkia, every engagement includes engineers embedded with your team until the solution is running smoothly on its own.</p>
    `
  }
];

const formatDate = iso =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });

const postCard = a => `
  <article class="post">
    <a href="article.html?id=${a.id}" class="post-img ${a.theme}" aria-hidden="true" tabindex="-1"><span class="post-cat">${a.category}</span></a>
    <time datetime="${a.date}">${formatDate(a.date)} · ${a.readTime} min read</time>
    <h3><a href="article.html?id=${a.id}">${a.title}</a></h3>
    <p class="post-excerpt">${a.excerpt}</p>
    <a href="article.html?id=${a.id}" class="link-arrow">Read the article →</a>
  </article>`;
