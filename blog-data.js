// ==========================================================================
// Blog Dataset: Sample Articles for "My First Blog"
// Contains realistic, high-quality content across diverse categories
// ==========================================================================

const blogPosts = [
  {
    id: 1,
    title: "The Future of Web Development in 2026 and Beyond",
    slug: "future-of-web-development-2026",
    category: "Technology",
    date: "Nov 10, 2026",
    rawDate: "2026-11-10",
    readTime: "5 min read",
    author: {
      name: "Alex Rivera",
      role: "Lead Frontend Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    summary: "Explore emerging trends shaping modern software engineering, from intelligent compilation to client-side WebAssembly runtimes and edge computing.",
    content: `
      <p class="lead">The landscape of modern web development is evolving at a breakneck pace. As client hardware gains unprecedented processing capabilities and edge networks expand globally, our paradigms for building web applications are experiencing a monumental shift.</p>
      
      <h2>1. The Rise of Sub-Millisecond Edge Runtimes</h2>
      <p>Modern applications are moving closer to the user than ever before. Serverless functions deployed at the edge execute compute operations directly within local points of presence (PoPs), virtually eliminating latency for global user bases.</p>
      
      <blockquote>"The fastest request is the one that never has to cross an ocean. Edge architecture transforms global performance from an afterthought into a default guarantee."</blockquote>
      
      <h2>2. WebAssembly (Wasm) Entering the Mainstream</h2>
      <p>WebAssembly is no longer confined to experimental game engines and media converters. With component models stabilizing, languages like Rust and Go can run critical application services securely within browser sandboxes at near-native speeds.</p>
      
      <h2>3. Intelligent Developer Tooling</h2>
      <p>Modern bundlers, linters, and compilers now leverage real-time static analysis and predictive optimization. In 2026, building responsive, resilient interfaces is about orchestrating modular architectures with atomic design principles and minimal bundle overhead.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Embrace static-first and edge-first caching patterns.</li>
        <li>Prioritize Web Core Vitals and accessibility from day one.</li>
        <li>Leverage modern CSS capabilities like subgrid and container queries instead of heavy utility bundles.</li>
      </ul>
    `,
    likes: 142,
    tags: ["WebDev", "Architecture", "JavaScript", "Cloud"],
    featured: true
  },
  {
    id: 2,
    title: "Mastering CSS Grid and Flexbox for Modern Layouts",
    slug: "mastering-css-grid-and-flexbox",
    category: "Web Design",
    date: "Nov 08, 2026",
    rawDate: "2026-11-08",
    readTime: "4 min read",
    author: {
      name: "Sophia Chen",
      role: "UI/UX Designer & Engineer",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
    summary: "Learn when to pick CSS Grid versus Flexbox, how to build fluid responsive components without media query overload, and leverage modern CSS units.",
    content: `
      <p class="lead">For years developers wrestled with floats, clearfixes, and table displays. Today, CSS Grid and Flexbox work in harmony to power the most sophisticated layouts with surgical precision.</p>

      <h2>Grid vs. Flexbox: The Fundamental Rule</h2>
      <p>The simplest mental model is dimensional focus:</p>
      <ul>
        <li><strong>Flexbox (One-Dimensional):</strong> Ideal for distributing items in a row or column (navbars, pill lists, button groups).</li>
        <li><strong>Grid (Two-Dimensional):</strong> Ideal for coordinating rows and columns simultaneously (dashboards, article grids, gallery viewports).</li>
      </ul>

      <h2>The Magic of <code>minmax()</code> and <code>auto-fit</code></h2>
      <p>Building responsive cards without writing a single media query is entirely possible:</p>
      <pre><code>.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}</code></pre>

      <p>This single declaration automatically wraps items gracefully whether viewed on a 4-inch phone or a 32-inch ultrawide monitor.</p>
    `,
    likes: 98,
    tags: ["CSS", "Design", "Responsive", "UI"],
    featured: false
  },
  {
    id: 3,
    title: "A Beginner's Practical Guide to Semantic HTML & SEO",
    slug: "beginners-guide-semantic-html-seo",
    category: "Tutorials",
    date: "Nov 05, 2026",
    rawDate: "2026-11-05",
    readTime: "6 min read",
    author: {
      name: "Marcus Vance",
      role: "Developer Advocate",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    summary: "Discover why clean semantic tags make your site accessible, rank significantly higher on search engines, and remain easily maintainable.",
    content: `
      <p class="lead">HTML is often considered the easiest web technology to learn, yet it is also the most frequently misused. Replacing generic <code>&lt;div&gt;</code> tags with purposeful semantic elements elevates both search ranking and accessibility.</p>

      <h2>Why Semantic HTML Matters</h2>
      <p>Search engine crawlers and screen readers rely on document outlines to understand content hierarchy. When everything is a div soup, assistive technologies struggle to provide meaningful navigation shortcuts.</p>

      <h2>Essential Semantic Tags to Use Today</h2>
      <ul>
        <li><code>&lt;header&gt;</code>: Top-level navigational framing.</li>
        <li><code>&lt;main&gt;</code>: The primary unique subject matter of the document.</li>
        <li><code>&lt;article&gt;</code>: Self-contained, syndicatable content units like blog entries.</li>
        <li><code>&lt;section&gt;</code>: Thematic groupings with distinct headings.</li>
        <li><code>&lt;aside&gt;</code>: Tangentially related side content or bios.</li>
      </ul>

      <h2>Structured Data: The Superpower</h2>
      <p>Integrating JSON-LD Schema markup tells Google directly who wrote the article, when it was published, and what topics it addresses, unlocking rich search snippets and carousel placements.</p>
    `,
    likes: 187,
    tags: ["HTML", "SEO", "Accessibility", "Beginners"],
    featured: true
  },
  {
    id: 4,
    title: "10 Proven Habits to Accelerate Your Career as a Developer",
    slug: "10-habits-accelerate-developer-career",
    category: "Career",
    date: "Nov 01, 2026",
    rawDate: "2026-11-01",
    readTime: "7 min read",
    author: {
      name: "Alex Rivera",
      role: "Lead Frontend Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
    summary: "Beyond syntax and frameworks: how communication, curiosity, deliberate practice, and empathy turn good coders into extraordinary engineering leaders.",
    content: `
      <p class="lead">Early in your software engineering journey, your focus naturally gravitates toward syntax, libraries, and technical tricks. But as you progress, the differentiators shift toward how you solve problems and collaborate.</p>

      <h2>1. Write for Humans First</h2>
      <p>Code is read twenty times more often than it is written. Clear variable naming, modular functions, and concise architectural explanations save teams hundreds of debugging hours.</p>

      <h2>2. Learn the Business Domain</h2>
      <p>Great developers do not simply build tickets; they understand how their software brings value to customers and solves business bottlenecks.</p>

      <h2>3. Share What You Learn</h2>
      <p>Writing blog posts, mentoring juniors, and delivering lunch-and-learn presentations solidify your own comprehension while building your professional reputation.</p>
    `,
    likes: 215,
    tags: ["Career", "Productivity", "Mindset", "Mentorship"],
    featured: false
  },
  {
    id: 5,
    title: "Designing for Digital Wellbeing and Focused Productivity",
    slug: "designing-digital-wellbeing-focused-productivity",
    category: "Lifestyle",
    date: "Oct 28, 2026",
    rawDate: "2026-10-28",
    readTime: "4 min read",
    author: {
      name: "Elena Rostova",
      role: "Product Strategist & Writer",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80",
    summary: "How to craft a calm work environment, tame notification fatigue, and build sustainable creative rituals in an always-connected digital era.",
    content: `
      <p class="lead">Constant context switching depletes cognitive stamina. Protecting your attention span is the single highest leverage investment you can make for your creative output.</p>

      <h2>The Cost of Micro-Distractions</h2>
      <p>Studies reveal it takes an average of 23 minutes to regain deep focus after a casual interruption. When push notifications fire constantly, true deep work becomes unattainable.</p>

      <h2>Actionable Focus Tactics</h2>
      <ul>
        <li>Batch communications into two distinct time blocks daily.</li>
        <li>Embrace single-tasking with 45-minute timed focus sprints.</li>
        <li>Curate a clutter-free physical workspace that inspires calm.</li>
      </ul>
    `,
    likes: 89,
    tags: ["Productivity", "Lifestyle", "Focus", "Wellbeing"],
    featured: false
  },
  {
    id: 6,
    title: "Demystifying Asynchronous JavaScript: Promises & Async/Await",
    slug: "demystifying-asynchronous-javascript",
    category: "Tutorials",
    date: "Oct 24, 2026",
    rawDate: "2026-10-24",
    readTime: "8 min read",
    author: {
      name: "Marcus Vance",
      role: "Developer Advocate",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    summary: "Clear mental models for the JavaScript Event Loop, Callback Queues, Microtasks, and error handling with async/await.",
    content: `
      <p class="lead">JavaScript's single-threaded event loop can seem enigmatic at first. Once you grasp how microtasks and the call stack interact, writing resilient async code becomes intuitive.</p>

      <h2>The Event Loop Mental Model</h2>
      <p>JavaScript processes synchronous code on its call stack. When an asynchronous operation initiates (like a fetch or timer), the runtime hands it off to background browser APIs, queuing the resolution in the microtask queue.</p>

      <h2>Clean Error Handling with Try/Catch</h2>
      <pre><code>async function fetchArticles() {
  try {
    const response = await fetch('/api/articles');
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Failed to retrieve articles:', err);
    showUserFeedback('Could not load articles. Please retry.');
  }
}</code></pre>
      <p>Always pair async/await calls with defensive error handling to prevent silent application freezes.</p>
    `,
    likes: 164,
    tags: ["JavaScript", "Async", "Coding", "Tutorial"],
    featured: false
  },
  {
    id: 7,
    title: "Color Theory & Typography: The DNA of Modern Interfaces",
    slug: "color-theory-typography-modern-interfaces",
    category: "Web Design",
    date: "Oct 18, 2026",
    rawDate: "2026-10-18",
    readTime: "5 min read",
    author: {
      name: "Sophia Chen",
      role: "UI/UX Designer & Engineer",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
    summary: "Master the 60-30-10 color harmony rule, typography scales, contrast ratios, and how to create cohesive visual hierarchy.",
    content: `
      <p class="lead">Visual design is not subjective decoration—it is a functional communication framework that guides a reader's eye effortlessly across information.</p>

      <h2>The 60-30-10 Color Rule</h2>
      <p>A proven distribution for balanced interfaces:</p>
      <ul>
        <li><strong>60% Dominant Neutral:</strong> Background surfaces and canvas cards.</li>
        <li><strong>30% Secondary Structure:</strong> Navigation headers, borders, secondary text, and icons.</li>
        <li><strong>10% Accent Energy:</strong> Primary action buttons, badges, key interactive highlights.</li>
      </ul>

      <h2>Typography Scales</h2>
      <p>Using a mathematical ratio (such as the Major Third: 1.25) ensures each heading step feels harmonious without arbitrary pixel guessing.</p>
    `,
    likes: 112,
    tags: ["Design", "Typography", "ColorTheory", "UI"],
    featured: false
  },
  {
    id: 8,
    title: "Building Safe, Scalable REST APIs: Principles and Best Practices",
    slug: "building-safe-scalable-rest-apis",
    category: "Technology",
    date: "Oct 12, 2026",
    rawDate: "2026-10-12",
    readTime: "6 min read",
    author: {
      name: "Alex Rivera",
      role: "Lead Frontend Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
    summary: "A blueprint for clean resource modeling, idempotency, rate limiting, versioning strategies, and descriptive HTTP status codes.",
    content: `
      <p class="lead">APIs are durable contracts. Designing them with foresight prevents breaking client changes and ensures smooth scale over years of evolution.</p>

      <h2>1. Resource-Centric URI Design</h2>
      <p>Keep endpoints noun-based and use standard HTTP verbs (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>) to communicate intended mutations.</p>

      <h2>2. Idempotency on Mutation</h2>
      <p>Support unique idempotency tokens on payment or critical post operations to prevent duplicate transactions if network connections stutter.</p>

      <h2>3. Granular Error Payloads</h2>
      <p>Return actionable error structures containing field-level issues so client applications can display intuitive user guidance immediately.</p>
    `,
    likes: 133,
    tags: ["Backend", "API", "WebDev", "Security"],
    featured: false
  }
];

// Helper to get category list with counts
function getCategoryCounts() {
  const counts = { All: blogPosts.length };
  blogPosts.forEach(post => {
    counts[post.category] = (counts[post.category] || 0) + 1;
  });
  return counts;
}
