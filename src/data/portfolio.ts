export type Media = {
  src: string;
  alt: string;
  caption?: string;
};

export type Highlight =
  | string
  | { text: string; href: string };

export type Project = {
  slug: string;
  title: string;
  client?: string;
  pitch: string;
  body: string[];
  highlights?: Highlight[];
  skills: string[];
  press?: { title: string; outlet?: string; url?: string }[];
  patents?: number;
  status?: "shipped" | "prototype" | "research" | "personal";
  hero?: Media;
  gallery?: Media[];
};

export type Employer = {
  slug: string;
  name: string;
  position: string;
  timeframe: string;
  startYear: number | "always";
  endYear: number | "present";
  location?: string;
  kind: "employer" | "founded" | "education" | "personal";
  summary: string;
  metric?: { label: string; value: string };
  projects: Project[];
};

export const employers: Employer[] = [
  {
    slug: "alarm",
    name: "Alarm.com",
    position: "Senior Principal Software Engineer — Creation Lab",
    timeframe: "Sep 2014 – Dec 2025",
    startYear: 2014,
    endYear: 2025,
    location: "Tysons Corner, VA / Remote",
    kind: "employer",
    summary:
      "First engineer on Creation Lab — Alarm.com's internal product-engineering and innovation team. Eleven years cycling between research, prototype, alpha, and handoff: tracking technology trends, building things that didn't exist yet, and seeing the better ones land in real products. Joined as the company crossed $167M in market cap; left as it crossed $2.5B.",
    metric: { label: "Market cap, join → exit", value: "$167M → $2.5B" },
    projects: [
      {
        slug: "glance",
        title: "Glance",
        pitch:
          "An AI-first home device built around question-and-answer, not state lights — designed for the rooms people actually live in, not the perimeter where panels go.",
        body: [
          "Glance was the product I shaped after the AR/VR work convinced me the next disruption in security and home automation would be AI-driven, not panel-driven. A typical Alarm.com system already contains enormous amounts of unstructured data — video clips, sensor histories, live camera feeds. The bet was that with the right UX, available CV/ML could turn that data into answers to the questions people actually have: what time do I usually get home Thursdays, where did I leave my laptop, was the dog let out, is anyone home.",
          "We built a video dashboard intended for kitchens and living rooms, surfacing event-driven video alerts the moment something started, persistent state alerts for things like an open garage, voice control over smart-home devices, and a question-answer paradigm where the user asks, the system shortcuts to a likely answer, and the user's confirmation becomes training signal for the next iteration.",
          "I led product, did device and cloud engineering, ran the prototype manufacturing, and operated the small team's loose DevOps. The hard parts were the latency budget across CV/LLM pipelines and the industrial design — I did the early CAD and 3D-printed enclosures myself.",
        ],
        skills: [
          "Product Strategy",
          "Computer Vision",
          "LLM",
          "NLP",
          "Node.js",
          "Python",
          "MongoDB",
          "AWS",
          "CAD",
        ],
        status: "prototype",
        hero: {
          src: "/media/glance/glance-device.jpg",
          alt: "Glance device prototype on a kitchen counter",
        },
        gallery: [
          { src: "/media/glance/glance-device.jpg", alt: "Glance device prototype" },
          { src: "/media/glance/glance-4.jpeg", alt: "Glance prototype, alternate view" },
          { src: "/media/glance/glance-ui-1.png", alt: "Glance dashboard UI" },
          { src: "/media/glance/glance-ui-2.png", alt: "Glance event view" },
        ],
      },
      {
        slug: "visual-intelligence-hub",
        title: "Visual Intelligence Hub",
        pitch:
          "A Jetson Nano edge device that turns any security camera into a trainable state sensor — point, tag, infer.",
        body: [
          "The Hub solved a class of problems that didn't fit standard sensors: anything visually obvious but otherwise hard to instrument. Connect it to a camera, mark a few example frames per state in the web UI, and the device learns to recognize that state and log a clean event history.",
          "Real things I tracked at home: my woodworking bandsaw left under blade-tension (which damages the tool over time); whether the trash got put out on trash day; how many hours the kids actually had the TV on. Inferences were stored alongside frames so users could correct mistakes and gradually sharpen the model.",
          "I led the team and owned the backend. The interesting design problem was the contract between the edge device and the training UI — making transfer learning legible to a non-technical user without dumbing it down.",
        ],
        skills: [
          "Computer Vision",
          "Transfer Learning",
          "Edge AI",
          "Node.js",
          "AWS",
          "Hardware",
        ],
        status: "prototype",
      },
      {
        slug: "noise-level-monitor",
        title: "Noise-Level Monitor",
        pitch:
          "A palm-sized noise sensor that helps short-term-rental owners catch parties before the city does — without ever recording audio.",
        body: [
          "PointCentral, an Alarm.com subsidiary serving short-term and vacation rental managers, came to Creation Lab with a sharp problem: in some municipalities a few noise complaints can cost a property its rental license. The product needed to detect prolonged loud-noise events while respecting guests' reasonable expectation of audio privacy — measure the sound, never record it.",
          "I designed a 3D-printed enclosure around the ESP8266 platform and ran a national customer alpha — over 100 devices in real properties across the country — to gather the decibel-and-frequency profiles that would inform thresholds and the production algorithm.",
          "PointCentral built on the alpha data and the prototype to ship a production product that's now used widely across the STR industry.",
        ],
        highlights: [
          "Productized by PointCentral as their Smart Noise Monitor — a category leader for vacation-rental compliance",
          "100+ devices deployed nationally during the customer alpha",
        ],
        skills: ["Embedded", "ESP8266", "Node.js", "AWS", "3D Printing", "CAD"],
        status: "shipped",
      },
      {
        slug: "mobile-safety-platform",
        title: "Mobile Safety Platform",
        pitch:
          "A platform play for life-safety outside the home — letting hardware makers build smart helmets, fall sensors, and gunshot detectors without owning the central-station and emergency-response stack.",
        body: [
          "Cell phones, cellular radios, and IoT mobile networks make it possible to extend security beyond the four walls of a house — to bike helmets that detect a crash, audio sensors that detect a gunshot, lanyards that detect a fall from an ATV, vital-sign monitors that detect a heart attack. The right people to build those products are the device makers who already understand the activity. They are not the right people to build the cloud layer that routes a signal through a central station to a 911 dispatcher.",
          "I defined the product strategy, recruited a key central-station partner and several device-manufacturer partners into the alpha, worked with Alarm.com Legal to draft the partner agreements, prototyped the platform implementations, and started hiring the team. The thesis was a recurring-revenue platform that gave Alarm.com a stake in every product the partners shipped.",
          "The body of work fed directly into Alarm.com's 2022 acquisition of Noonlight, a connected-safety platform with millions of users.",
        ],
        highlights: [
          "Seeded Alarm.com's October 2022 majority-stake acquisition of Noonlight",
          "Filed multiple patents on mobile-safety architecture and device routing",
        ],
        skills: ["Product Strategy", "Partnerships", "Node.js", "Patents"],
        press: [
          {
            title:
              "Alarm.com Acquires Noonlight, A Next-Generation Connected Safety Platform",
            outlet: "Business Wire",
            url: "https://www.businesswire.com/news/home/20221019006000/en/Alarm.com-Acquires-Noonlight-A-Next-Generation-Connected-Safety-Platform",
          },
        ],
        status: "shipped",
      },
      {
        slug: "testflow",
        title: "TestFlow",
        pitch:
          "An internal QA tool that lets engineers and quality engineers write natural-language a11y and i18n test suites that run across the entire web app.",
        body: [
          "TestFlow pairs the Claude Agent SDK with Playwright via MCP. Engineers describe a flow in plain English; the agent drives the browser; pre-defined, optimized templates keep the runs fast and the costs predictable. The tool runs across all of Alarm.com's web product, so accessibility and localization regressions get caught at platform scope rather than per-team.",
          "I built it on Claude Code, deployed it to internal infrastructure with Kubernetes and ArgoCD, and worked closely with the Quality Engineering team to define the tests and tune the suites.",
        ],
        skills: [
          "Claude Agent SDK",
          "MCP",
          "Playwright",
          "Python",
          "Kubernetes",
          "ArgoCD",
          "PostgreSQL",
        ],
        status: "shipped",
      },
      {
        slug: "connected-scale",
        title: "Connected Scale",
        pitch:
          "A connected scale platform that turned weight into a smart-home signal — for packages, propane, pet bowls, and one office cold-brew tap.",
        body: [
          "We built a Wi-Fi connected scale and threw it at a deliberately wide range of use cases: detecting when a package was placed on a porch or removed; alerting when propane was running low; triggering camera recordings when something heavy was added or removed; warning facilities when the office cold-brew keg was empty.",
          "I owned the product, led the team, designed and printed the prototype hardware, ran the employee alpha (where staff put units under pet bowls, on porches, and on cold-brew taps), and worked with Design Central in Columbus, OH on industrial design concepts.",
          "The conclusion was useful in itself: while many of the use cases worked, none of them shared a form factor that would justify a single SKU at Alarm.com's scale. We documented the learning, filed a patent (US10267668B1), and moved on.",
        ],
        highlights: [
          {
            text: "Patent US10267668B1 on connected-scale interactions",
            href: "https://patents.google.com/patent/US10267668B1",
          },
          "Industrial-design partnership with Design Central produced production concepts",
        ],
        skills: ["Hardware", "Node.js", "AWS", "MongoDB", "CAD", "Patents"],
        status: "prototype",
        hero: {
          src: "/media/connected-scale/scale-1.jpg",
          alt: "Connected Scale prototype",
        },
        gallery: [
          { src: "/media/connected-scale/scale-1.jpg", alt: "Connected Scale prototype" },
          { src: "/media/connected-scale/scale-2.jpg", alt: "Scale prototype, alternate angle" },
          { src: "/media/connected-scale/scale-3.jpg", alt: "Scale prototype in test fixture" },
          { src: "/media/connected-scale/scale-4.jpg", alt: "Scale alpha unit" },
          { src: "/media/connected-scale/scale-5.jpg", alt: "Scale alpha unit, alternate" },
        ],
      },
      {
        slug: "drone-ui",
        title: "Autonomous Drone UI",
        pitch:
          "Two weeks from request to working hotel-room demo: a ROS-integrated iPad app for tapping mission waypoints and watching live video back from an autonomous drone.",
        body: [
          "The Alarm.com drone team had autonomous navigation working but no presentable demo for an upcoming conference. My team and I built an integration with ROS and the drone's camera system in under two weeks — the demonstrator tapped waypoints on a map on an iPad, the drone flew the mission, and the live video came back via HLS to the same screen.",
          "It got the demo done. The work also clarified what the device-to-cloud-to-UI contract for autonomous platforms ought to look like inside Alarm.com's stack.",
        ],
        skills: ["ROS", "iOS", "HLS", "Integration"],
        status: "prototype",
      },
      {
        slug: "ar-vr-evaluation",
        title: "AR / VR Technology Evaluation",
        pitch:
          "A multi-month investigation that ended with a clear recommendation, a Unity-based installer-training PoC, and a patent on home-security alerts for VR users.",
        body: [
          "I evaluated AR and VR for Alarm.com on three axes: market readiness, market impact, and likely use cases over the following five years. VR's verdict was narrow: not yet mass-market, not high-impact for our product, but useful for installer training. I built a Unity-based proof-of-concept that the company's training team iterated on into a real program — dealer training events saw measurably higher engagement.",
          "AR's verdict was more interesting: consumer AR was years off, but the most valuable AR capabilities were also valuable without a headset. Specifically, contextual awareness — distinguishing important events from commonplace ones, and answering queries about events. That conclusion is what kicked off the Visual Intelligence Hub and Glance.",
          "I also filed a patent on using home-security sensing to alert VR users to critical real-world events they would otherwise miss inside a headset.",
        ],
        highlights: [
          {
            text: "US Patent 9,990,778 — \"Notification system for virtual reality devices\"",
            href: "https://patents.google.com/patent/US9990778",
          },
          "Findings directly seeded the Visual Intelligence Hub and Glance product directions",
        ],
        skills: ["Unity", "C#", "VR", "Research", "Patents"],
        status: "research",
      },
      {
        slug: "sales-ai",
        title: "SalesAI",
        pitch:
          "An iOS PoC for voice-to-Salesforce activity logging — dictate a meeting summary, get the right custom fields populated. Productized natively by the SF team after the PoC validated demand.",
        body: [
          "Sales reps were under-logging meetings in Salesforce, which made pipeline reporting noisy. I built a Salesforce-integrated iOS app that let reps dictate a quick summary on the way out of a meeting; an LLM extracted the right custom-field values; the Salesforce Mobile SDK wrote them in.",
          "Once the PoC validated that reps would actually use it, I helped the Alarm.com Salesforce team rebuild the same flow natively in Salesforce so it could be maintained alongside the rest of the SF implementation.",
        ],
        skills: ["Swift", "iOS", "LLM", "Salesforce", "Cursor"],
        status: "shipped",
      },
    ],
  },
  {
    slug: "personal",
    name: "Independent",
    position: "Personal projects",
    timeframe: "Always",
    startYear: "always",
    endYear: "present",
    kind: "personal",
    summary:
      "Side projects that exist because I wanted them to. Most are running in production for an audience of one (me) or a few (my family). A couple have escaped to the wider internet.",
    projects: [
      {
        slug: "anvil",
        title: "Anvil",
        pitch:
          "A ticketing system designed from the ground up for AI coding workflows — every feature exposed over MCP so LLMs file tickets, pull full context, and round-trip implementation plans alongside humans.",
        body: [
          "Existing trackers treat AI agents as second-class API consumers. Anvil flips that: companies → projects → tickets, with comments, attachments, ticket-to-ticket links, and versioned implementation plans, all reachable equally over a REST/web UI and over MCP. A per-comment and per-attachment use-as-context toggle lets the resolution-prompt service assemble exactly the right slice of a ticket's history when an agent prepares to work on it.",
          "The backend is TypeScript on Express with PostgreSQL (16+ migrations), local accounts plus OAuth, and a system-admin role for cross-company access. The MCP server uses the official @modelcontextprotocol/sdk with a custom transport, resolvers, and an encoding layer; it exposes tools for full ticket CRUD, attachment and comment context toggles, ticket linking, and getting/setting plans. A get_resolution_prompt tool assembles a ticket's description, context-flagged comments, attachments, and current plan into a single executable prompt.",
          "The frontend is a React SPA on Vite with Tailwind v4, TanStack Query, and react-md-editor for rich-markdown ticket bodies. Ships with a multi-stage Dockerfile and a deploy script for self-hosting. I use it daily as the source-of-truth tracker for everything, including this portfolio.",
        ],
        skills: [
          "TypeScript",
          "MCP",
          "PostgreSQL",
          "React",
          "Express",
          "Tailwind",
          "Docker",
        ],
        status: "personal",
        hero: {
          src: "/media/anvil/anvil-1.png",
          alt: "Anvil ticket detail view",
        },
        gallery: [{ src: "/media/anvil/anvil-1.png", alt: "Anvil ticket detail view" }],
      },
      {
        slug: "wikidmaps",
        title: "WikidMaps",
        pitch:
          "Live at wikidmaps.com — a flexible mapping tool that turns any image (PNG, JPG, SVG, PDF) into a tiled, collaborative interactive map.",
        body: [
          "Upload a floor plan, a fantasy world, a building site plan, a CAD export — WikidMaps tiles it at multiple zoom levels and gives you a Leaflet-driven interactive map you can drop markers, shapes, and rich-text-annotated items onto. Custom item types let users define their own field schemas and Handlebars-driven display templates.",
          "The image-processing pipeline runs on Google Cloud Run (Sharp for raster, Inkscape for complex SVG); storage backends include MongoDB GridFS, S3, and Cloudflare R2. Real-time collaboration uses Socket.io. Auth is email magic-link. There's a permission model with owner/editor/viewer roles, group sharing, distance-measurement tools with calibration, Stripe-backed supporter payments, and rate-limit-protected admin tooling.",
        ],
        skills: ["Next.js", "Leaflet", "MongoDB", "Cloud Run", "WebSockets", "Sharp"],
        status: "personal",
        hero: {
          src: "/media/wikidmaps/wm1.webp",
          alt: "WikidMaps editor with custom map and markers",
        },
        gallery: [
          { src: "/media/wikidmaps/wm1.webp", alt: "WikidMaps editor view" },
          { src: "/media/wikidmaps/wm2.webp", alt: "Map with custom markers" },
          { src: "/media/wikidmaps/wm3.webp", alt: "Item detail with rich text" },
          { src: "/media/wikidmaps/wm4.webp", alt: "Multi-layer map view" },
          { src: "/media/wikidmaps/wm5.webp", alt: "Distance measurement tools" },
        ],
      },
      {
        slug: "home-alerts",
        title: "Home Alerts",
        pitch:
          "Whole-house notification system on Raspberry Pi Zero W nodes — LEDs and audio in every room, choreographed from a central server, in custom 3D-printed enclosures.",
        body: [
          "Each node runs on a Pi Zero W with a ReSpeaker 2-mic HAT, holds a persistent WebSocket to the server, and responds to LED-pattern and audio commands. Solid colors, blinking, pulsing, chase animations with configurable brightness; WAV playback through aplay with looping and volume control through amixer; auto-reconnect; heartbeats.",
          "The server hosts both the WebSocket transport for nodes and an HTTP API for the React admin UI, which exposes a dashboard, a per-node and broadcast control panel, a sequence editor for multi-step alerts, and a sound-management interface with audio recording. Monorepo via npm workspaces, strict-mode TypeScript throughout, ES modules.",
        ],
        skills: ["Raspberry Pi", "TypeScript", "WebSockets", "GPIO", "React", "CAD"],
        status: "personal",
        hero: {
          src: "/media/home-alerts/home-alerts-1.jpg",
          alt: "Home Alerts node in its 3D-printed enclosure",
        },
        gallery: [
          {
            src: "/media/home-alerts/home-alerts-1.jpg",
            alt: "Home Alerts node in its 3D-printed enclosure",
          },
          {
            src: "/media/home-alerts/home-alerts-2.jpg",
            alt: "Home Alerts node, alternate angle",
          },
        ],
      },
      {
        slug: "kitchen-center",
        title: "Kitchen Center",
        pitch:
          "Recipe manager for the family kitchen tablet, powered by a three-phase Gemini extraction pipeline that turns any cooking-blog URL into a clean recipe in a few seconds.",
        body: [
          "Past kitchen-tablet apps in our house failed for the same reason: data entry. Modern recipe sites are SEO-bloated and bury the recipe under backstory; copying it by hand is the kind of friction that kills daily-use software. Kitchen Center replaces that with a paste-a-URL flow.",
          "The HTML cleaner strips ads, navigation, and trackers while preserving JSON-LD and recipe-specific markup. A three-phase Gemini 2.5 Flash pipeline extracts structured data, normalizes it to a strict JSON schema, and adds timer tags to instructions. SQLite via better-sqlite3 stores recipes with multi-section components, ingredients, instructions, tips, tags, and bidirectional links between recipes.",
          "The frontend is a responsive two-pane layout (ingredients ↔ instructions) with zoom modals for easier reading mid-cooking, a hamburger menu that opens automatically when no recipe is selected, and Google-Lens-friendly text-paste import for recipes from books.",
        ],
        skills: ["Node.js", "Gemini", "SQLite", "TypeScript", "Express"],
        status: "personal",
        hero: {
          src: "/media/kitchen-center/kitchen-center-1.png",
          alt: "Kitchen Center recipe view",
        },
        gallery: [
          { src: "/media/kitchen-center/kitchen-center-1.png", alt: "Kitchen Center recipe view" },
          { src: "/media/kitchen-center/kitchen-center-2.png", alt: "Kitchen Center ingredient zoom" },
        ],
      },
    ],
  },
  {
    slug: "3pillar",
    name: "3Pillar Global",
    position: "iOS Developer → Senior iOS Developer → Team Lead",
    timeframe: "Sep 2009 – Sep 2014",
    startYear: 2009,
    endYear: 2014,
    location: "Fairfax, VA",
    kind: "employer",
    summary:
      "Five years as a 3Pillar consultant. I picked up Objective-C and iOS development specifically to fill a gap in 3Pillar's bench, then built and led teams shipping flagship iOS work for PBS, Capital One, Comcast, and Hobsons — and a Marine Corps budget tool on the side.",
    projects: [
      {
        slug: "pbs-ipad",
        title: "PBS for iPad & PBS Kids Video",
        client: "PBS",
        pitch:
          "Two iPad apps for PBS, built by a two-engineer team — one a Webby winner, the other a Kidscreen and TIME-recognized streaming platform.",
        body: [
          "PBS for iPad launched in October 2010 as the iPad's video-streaming capabilities were still new enough that I was on the phone with Apple engineers troubleshooting them. PBS Kids Video followed in May 2011 with a completely custom kid-friendly UI — large, high-contrast, colorful controls designed for small children with developing dexterity, deliberately ignoring the standard iOS component library.",
          "Two engineers, working directly with PBS content teams and designers. The work won a Webby in 2011, won the Kidscreen/iKids Award for Best Streaming Video Platform (Preschool) at the 2014 awards (honoring 2013 work), made TIME's Top 25 iPad Apps for Kids in 2012, and landed on Babble's 50 Best Apps for Parents.",
        ],
        highlights: [
          "Webby Award (2011) — PBS for iPad",
          "Kidscreen/iKids Best Streaming Video Platform, Preschool (2014) — PBS Kids Video",
          "TIME Top 25 iPad Apps for Kids (2012)",
          "Babble.com 50 Best Apps for Parents (2012)",
        ],
        skills: ["iOS", "Objective-C", "Streaming Video", "HLS"],
        press: [
          {
            title: "PBS Brings Award-Winning Children's Programming to iPad",
            outlet: "PBS Press",
            url: "https://www.pbs.org/about/about-pbs/blogs/news/pbs-brings-award-winning-childrens-programming-to-ipad-with-new-app/",
          },
        ],
        status: "shipped",
        hero: {
          src: "/media/pbs/pbs-kids-ipad.png",
          alt: "PBS Kids Video on iPad",
        },
        gallery: [
          { src: "/media/pbs/pbs-kids-ipad.png", alt: "PBS Kids Video on iPad" },
          { src: "/media/pbs/pbs-download.png", alt: "PBS app screen" },
        ],
      },
      {
        slug: "capital-one-wallet",
        title: "Capital One Mobile Wallet",
        client: "Capital One",
        pitch:
          "Sole engineer who carried the Capital One Wallet from concept-phase work in C1 Labs through pilot and into one of the first apps designed to complement Apple Pay.",
        body: [
          "I joined Capital One inside C1 Labs in Clarendon doing conceptual mobile-wallet work — supporting UX research, building proof-of-concept iOS apps. Strong work from that phase moved me onto a cross-functional team building a pilot card-companion app: I shipped the iOS app, built supporting server components, and maintained the Linux dev/prod environments.",
          "When the pilot wrapped, the team behind the production Capital One Mobile Wallet was formed — an app designed specifically to complement Apple Pay before Apple Pay had been publicly announced. I was the only engineer who worked on the wallet from concept through final launch in October 2014.",
        ],
        highlights: [
          "Sole engineer present from concept phase through production launch",
          "Among the first banking apps designed specifically to complement Apple Pay",
        ],
        skills: ["iOS", "Objective-C", "Apple Pay", "Linux", "Backend"],
        press: [
          {
            title: "Capital One Debuts a New Mobile Wallet App Designed to Work with Apple Pay",
            outlet: "TechCrunch",
            url: "https://techcrunch.com/2014/10/01/capital-one-debuts-a-new-mobile-wallet-app-designed-to-work-with-apple-pay/",
          },
        ],
        status: "shipped",
      },
      {
        slug: "comcast-sales",
        title: "Comcast Remote Sales App",
        client: "Comcast",
        pitch:
          "On-site B2B sales tool: configure-price-quote, walk through the deal, sign on the device — close the sale before the rep leaves the customer's office.",
        body: [
          "I led a small remote development team building an iPad sales app for Comcast Business. Reps configured custom packages, the pricing engine resolved the math, the rep walked the customer through the details, and the customer signed on the device through the Docusign integration we built. Closed deals flowed back through Salesforce.",
          "It was a rare combination — distributed team management, a non-trivial pricing engine, two enterprise-platform integrations, and a customer-facing iOS UX, all in one project.",
        ],
        skills: ["iOS", "Objective-C", "DocuSign", "Salesforce", "Team Lead"],
        status: "shipped",
      },
      {
        slug: "naviance-student",
        title: "Naviance Student",
        client: "Hobsons",
        pitch:
          "Took over the early-stage iOS app for Naviance — the college- and career-readiness platform used by thousands of high schools — and got it production-ready with a distributed team.",
        body: [
          "Naviance is the college-planning, counselor-communication, and task-management platform used by a sizable share of US high schools. I picked up the iOS app in its early stages and worked with a distributed team to update and integrate the Naviance APIs.",
        ],
        skills: ["iOS", "Objective-C", "Distributed Team"],
        press: [
          {
            title: "Hobsons Takes Naviance Mobile with Launch of iPhone App",
            outlet: "PR Newswire",
            url: "https://www.prnewswire.com/news-releases/hobsons-takes-naviance-mobile-with-launch-of-iphone-app-195237761.html",
          },
        ],
        status: "shipped",
      },
      {
        slug: "obmt",
        title: "OBMT — USMC Budget Tool",
        client: "Stanley",
        pitch:
          "Marine Corps budget tool that consolidated disparate sources into one application with hierarchical drill-down and reconciliation.",
        body: [
          "OBMT brought disparate budget data into a single application that let analysts drill down through complex hierarchies and reconcile differences across the parts of the budget. I built the hierarchical drill-down using ColdFusion + Flex/ActionScript, the Flex interfaces for managing budget data, and a centralized client-and-server-side form-validation system.",
        ],
        skills: ["ColdFusion", "Flex", "ActionScript", "MSSQL"],
        status: "shipped",
      },
    ],
  },
  {
    slug: "brightearth",
    name: "BrightEarth",
    position: "Lead Software Engineer",
    timeframe: "Jul 2009 – Sep 2010",
    startYear: 2009,
    endYear: 2010,
    kind: "employer",
    summary:
      "Two-person project — Michael Graham conceived and funded it through the US Holocaust Memorial Museum, I built it. A map-based social network for UN field workers, intended as a tool for tracking and preventing genocide. Featured in Wired and Nature.",
    projects: [
      {
        slug: "humanitarian-sensor-web",
        title: "Humanitarian Sensor Web",
        pitch:
          "Map-based social network for UN field workers, designed for tracking events and infrastructure relevant to humanitarian response — and, where possible, preventing genocide.",
        body: [
          "BrightEarth gave aid workers a fast way to map the things humanitarian response actually depends on: airstrips, bridges, refugee and IDP camps, cholera outbreaks, infrastructure damage. Administrators could define new marker types with flexible field schemas — without developer involvement — so the tool stayed useful as the situations on the ground changed.",
          "I implemented designer interfaces in PHP-driven templates and JavaScript / AJAX, ran the dev and demo servers, designed the object and database structures for flexible per-category field-sets, integrated with the Google Maps API back when that was pioneering work, and built a custom Google Maps tile type that rendered Open Street Map tiles in cases where Google's coverage was weak.",
          "Funding came in part from the US Holocaust Memorial Museum, which conceived of the tool as part of its genocide-prevention work. Data sourced from the UN Humanitarian Information Centre for Darfur, including roads, refugee camps, and destroyed villages.",
        ],
        highlights: [
          "Featured in Nature and Wired",
          "Built for and used by UN field-based humanitarian agencies",
          "Pioneering Google Maps + custom OSM tile integration (2009)",
        ],
        skills: ["PHP", "MySQL", "Google Maps API", "JavaScript", "AJAX"],
        press: [
          {
            title: "Google Earth Zooms In on Darfur Genocide",
            outlet: "Wired",
            url: "https://www.wired.com/2007/06/google-earth-zooms-in-on-darfur-genocide/",
          },
          {
            title: "Evolving a Global System of Info-Webs",
            outlet: "iRevolutions",
            url: "https://irevolutions.org/2009/10/11/evolving-a-global-system-of-info-webs/",
          },
        ],
        status: "shipped",
      },
    ],
  },
  {
    slug: "ondialog",
    name: "OnDialog",
    position: "PHP Developer",
    timeframe: "Oct 2007 – Sep 2009",
    startYear: 2007,
    endYear: 2009,
    kind: "employer",
    summary:
      "Early-SaaS landing-page builder for marketing teams. I rebuilt the Salesforce integration so customers could ship arbitrarily complex custom integrations without anyone touching code.",
    projects: [
      {
        slug: "ondialog-lp",
        title: "OnDialog Landing Pages",
        pitch:
          "A no-code landing-page tool with deep Salesforce integration — and a visual web-page editor at a time when 'no-code' wasn't yet a category.",
        body: [
          "I maintained the original codebase while architecting a full product rewrite with a small team. The standout work was rebuilding the Salesforce integration to support an unlimited number of default and custom save processes — the result was that customers' complicated SF customizations became seamless to set up and required no code changes from us.",
          "I also designed and built the JavaScript HTML page/site editor that customers used to compose landing pages.",
        ],
        skills: ["PHP", "MySQL", "JavaScript", "AJAX", "Salesforce"],
        status: "shipped",
      },
    ],
  },
  {
    slug: "mymenuspot",
    name: "MyMenuSpot.com",
    position: "Founder",
    timeframe: "May 2005 – Oct 2007",
    startYear: 2005,
    endYear: 2007,
    location: "Silver Spring, MD",
    kind: "founded",
    summary:
      "Restaurant-menu directory startup, founded after my wife and I moved to a new neighborhood and discovered Google Maps would tell us what was nearby but not what was on the menu. Pioneering Google Maps integration in 2005. Full-stack ownership: product, engineering, sales, ops. The data-entry bottleneck killed it before it could scale nationally.",
    projects: [
      {
        slug: "mymenuspot",
        title: "MyMenuSpot",
        pitch:
          "Ad-supported menu directory with premium tools for SMB restaurant owners — early Google Maps mashup, hand-walked sales, manual menu data entry that turned out to be the unsolvable bottleneck.",
        body: [
          "I designed and developed a large-scale dynamic web application — PHP, MySQL, C++, Python, HTML, CSS, JavaScript, AJAX — and integrated it with the Google Maps API and third-party geocoders at a time when both were uncommon in consumer products. The launch market was Silver Spring, MD with a national plan; the revenue model was free ad-supported menus with paid premium features (ad-free menus, marketing tools) for restaurant owners.",
          "I marketed it the only way it could be marketed at the time: walking into restaurants and pitching their owners. My wife was the primary investor and helped with restaurant outreach and data entry. The site never fully launched nationally — manual menu data entry was a bottleneck I couldn't solve without scale I couldn't yet afford.",
          "It taught me everything I'd later use about 0→1 product work: the willingness to do unscalable manual things in the early days, the discipline to identify the real bottleneck rather than the obvious one, and how to know when an unmet bottleneck means it's time to stop.",
        ],
        skills: ["PHP", "MySQL", "Google Maps API", "JavaScript", "AJAX", "Founder"],
        status: "shipped",
      },
    ],
  },
  {
    slug: "georgetown",
    name: "Georgetown University",
    position: "ColdFusion Developer (LLTC, CNDLS) and SNHS",
    timeframe: "2002 – 2007",
    startYear: 2002,
    endYear: 2007,
    location: "Washington, DC",
    kind: "education",
    summary:
      "Student-worker developer at the Language Learning Technology Center (part of CNDLS) and the School of Nursing & Health Studies. Replaced a paper time-tracking system with software that ended up being adopted by a parent department, integrated a barcode scanner into a media catalog using Flash + ColdFusion, and built multimedia language-learning tools for nurses serving Spanish-speaking populations.",
    projects: [
      {
        slug: "lltc",
        title: "Language Learning Technology Center Tools",
        pitch:
          "Replaced the LLTC's paper time sheets with a web app that the parent department later adopted; added barcode-scanner check-in/check-out to the media catalog using a Flash + ColdFusion bridge.",
        body: [
          "Several years of student-developer work for the LLTC under the umbrella of Georgetown's Center for New Designs in Learning and Scholarship. The interesting pieces: a robust web-based time-sheet that replaced the department's paper system and was eventually adopted by the parent department; a barcode-scanner integration with the media catalog (Flash for the scanner side, ColdFusion for the data); and a series of research tools for PhD candidates working with the LLTC.",
        ],
        skills: ["ColdFusion", "Flash", "MS Access", "Barcode Integration"],
        status: "shipped",
      },
      {
        slug: "snhs-medical-spanish",
        title: "Medical Spanish Learning Tools",
        pitch:
          "Multimedia tools to help nursing students and professionals communicate with Spanish-speaking patients — built with Professor Maria Ignacia Klopf at Georgetown's School of Nursing & Health Studies.",
        body: [
          "I worked with SNHS faculty on language-learning tools that integrated audio, video, and text into training and testing applications. The flexible content model meant new media — recordings, scenarios, drills — could be added without further development work.",
          "The motivation was straightforward: improve healthcare for minority populations by giving nurses a low-friction way to develop Spanish proficiency in clinical contexts.",
        ],
        skills: ["ColdFusion", "Flash", "MS Access", "Healthcare"],
        status: "shipped",
      },
    ],
  },
  {
    slug: "bluemoon",
    name: "Bluemoon Hosting",
    position: "Founder",
    timeframe: "1997 – 2001",
    startYear: 1997,
    endYear: 2001,
    kind: "founded",
    summary:
      "Web-hosting reseller I founded as a high-school student, with a vision for vertical-specific value-added software bundled with hosting. I had clients; I never realized the full software-product vision. Included as evidence of long-running entrepreneurial reflexes — the same instincts that later showed up in MyMenuSpot, BrightEarth, and my current early-stage CTO work.",
    projects: [
      {
        slug: "bluemoon",
        title: "Bluemoon Hosting",
        pitch:
          "Hosting reseller business with a plan to differentiate via custom vertical software for SMB clients — a high-school version of what 'value-added hosting' eventually became.",
        body: [
          "I had real clients on real servers. The dream was building specialized software packages for specific business verticals — restaurant menus, contractor scheduling, that sort of thing — and bundling them with hosting to give small businesses tools they couldn't have afforded to build themselves. I shipped the hosting piece; the software-product piece never quite materialized at the scale I wanted.",
        ],
        skills: ["LAMP", "PHP", "Apache", "MySQL", "Linux", "Founder"],
        status: "shipped",
      },
    ],
  },
  {
    slug: "art",
    name: "Art",
    position: "Hands and a CO₂ laser",
    timeframe: "Always",
    startYear: "always",
    endYear: "present",
    kind: "personal",
    summary:
      "I don't consider myself a particularly talented artist, but I enjoy making things — usually with an engineering bent. CNC laser cuts on hardwood, 3D-printed jigs to make machining repeatable, the occasional pair of speakers built with my son.",
    projects: [
      {
        slug: "art-catan",
        title: "Settlers of Catan board",
        pitch:
          "A wall-mountable Catan board built as a gift for my wife — five hardwoods, an 80-watt CO₂ laser, and rare-earth magnets so the game pieces stay put when the board hangs vertically.",
        body: [
          "Built from maple, cherry, walnut, hickory, and sapele. I machined each hardwood into thin boards of consistent thickness, then cut the hex tiles on the laser. Every piece has a small neodymium magnet inset into its back so the board can be rearranged for play and re-hung as wall art when the game's done.",
          "The hex spacing is tuned so the game's roads and settlements fit comfortably between the tiles in play — easy to place and move around, hard to jostle out of position by accident.",
        ],
        skills: ["CO₂ Laser", "CAD", "Woodworking", "Magnets"],
        status: "personal",
        hero: {
          src: "/media/art-catan/catan-1.jpeg",
          alt: "Custom hardwood Settlers of Catan board mounted on a wall",
        },
        gallery: [
          { src: "/media/art-catan/catan-1.jpeg", alt: "Custom Catan board, mounted view" },
          { src: "/media/art-catan/catan-2.jpg", alt: "Custom Catan board in play" },
        ],
      },
      {
        slug: "art-speakers",
        title: "Hardwood Speakers",
        pitch:
          "Two pairs of speakers built with my son — black walnut and purpleheart for one, cherry and purpleheart for the other.",
        body: [
          "A weekend project that turned into a longer one. The grain match on the walnut-and-purpleheart pair is the part I'm proudest of.",
        ],
        skills: ["Woodworking", "Hand Tools"],
        status: "personal",
        hero: {
          src: "/media/art-speakers/speakers-1.jpg",
          alt: "Hardwood speakers built with cherry and purpleheart",
        },
        gallery: [
          { src: "/media/art-speakers/speakers-1.jpg", alt: "Hardwood speakers, finished" },
          { src: "/media/art-speakers/speakers-2.jpg", alt: "Speakers in progress" },
        ],
      },
      {
        slug: "art-clocks",
        title: "Clocks",
        pitch:
          "An ongoing series of wooden clocks — design experiments that mostly end up on someone's wall.",
        body: [
          "A recurring excuse to play with hardwood inlays, layered cuts, and dial geometry. Each one is a slight variation on whatever I learned from the last.",
        ],
        skills: ["CAD", "Woodworking"],
        status: "personal",
        hero: {
          src: "/media/art-clocks/clocks-1.jpg",
          alt: "Wooden clock",
        },
        gallery: [
          { src: "/media/art-clocks/clocks-1.jpg", alt: "Wooden clock" },
          { src: "/media/art-clocks/clocks-2.jpeg", alt: "Clock detail" },
          { src: "/media/art-clocks/clocks-3.jpg", alt: "Clock with hardwood layers" },
          { src: "/media/art-clocks/clocks-4.jpg", alt: "Earlier clock variant" },
          { src: "/media/art-clocks/clocks-5.jpg", alt: "Clock face detail" },
          { src: "/media/art-clocks/clocks-6.jpg", alt: "Clock variant" },
          { src: "/media/art-clocks/clocks-7.jpg", alt: "Clock variant" },
        ],
      },
      {
        slug: "art-other",
        title: "Other",
        pitch: "A handful of other things I've made.",
        body: [],
        skills: [],
        status: "personal",
        hero: {
          src: "/media/art-other/other-1.jpg",
          alt: "Other handmade work",
        },
        gallery: [
          { src: "/media/art-other/other-1.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-2.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-3.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-4.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-5.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-6.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-7.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-8.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-9.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-10.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-11.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-12.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-13.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-14.jpg", alt: "Other handmade work" },
          { src: "/media/art-other/other-15.jpg", alt: "Other handmade work" },
        ],
      },
    ],
  },
];

export const totalProjects = employers.reduce((sum, e) => sum + e.projects.length, 0);
export const totalEmployers = employers.filter(
  (e) => e.kind === "employer" || e.kind === "education",
).length;
export const totalFounded = employers.filter((e) => e.kind === "founded").length;
export const totalPatents = employers
  .flatMap((e) => e.projects)
  .reduce((sum, p) => sum + (p.patents ?? 0), 0);
