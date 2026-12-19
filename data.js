/* ═══════════════════════════════════════════════════
   SHUBHRANSH OS — Structured Portfolio & Resume Data
   Design inspired by Ishant Periwal & Sayana Chand.K (schand-k)
   ═══════════════════════════════════════════════════ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Shubhransh Gupta",
    shortName: "SHUBHRANSH",
    role: "Senior iOS Engineer · SDE-2",
    company: "Pocket FM",
    location: "Bengaluru, India",
    phone: "+91-9108017934",
    email: "gupta.subhransh@gmail.com",
    website: "https://shubhransh.is-a.dev/",
    github: "https://github.com/shubhransh-gupta",
    githubUser: "shubhransh-gupta",
    linkedin: "https://www.linkedin.com/in/shubhransh-gupta/",
    medium: "https://medium.com/@Shubhransh-Gupta",
    mediumHandle: "@Shubhransh-Gupta",
    resumePdf: "Shubhransh-Gupta-Resume.pdf",
    designCredit: {
      name: "Sayana Chand.K",
      handle: "schand-k",
      url: "https://github.com/schand-k",
      reference: "https://www.wallofportfolios.in/portfolios/ishant-periwal/"
    },
    tagline:
      "5+ years building high-scale iOS platforms at Pocket FM, Navi, MakeMyTrip & Nuclei. Open-source contributor to Apple Swift, Google & Fastlane."
  },

  stats: [
    { value: "5+", label: "Years in iOS" },
    { value: "99.6%", label: "Crash-Free Sessions" },
    { value: "50M+", label: "Daily Active Users" },
    { value: "8+", label: "Upstream OSS PRs" }
  ],

  experience: [
    {
      company: "Pocket FM",
      role: "SDE 2 · iOS",
      period: "Aug 2026 – Present",
      location: "Bengaluru, India",
      badge: "CURRENT",
      bullets: [
        "Improved crash-free sessions from 99.4% to 99.6% by fixing critical memory leaks and stability bugs.",
        "Built Profile Revamp v1 & v2 with smart sign-up nudges, boosting user onboarding conversion.",
        "Integrated in-stream, mid-stream, and post-stream audio ads across shows for monetization."
      ],
      tags: ["Swift", "Audio Ads", "Memory Profiling", "Profile Revamp", "Stability"]
    },
    {
      company: "Navi",
      role: "SDE 2 · iOS",
      period: "May 2025 – Mar 2026",
      location: "Bengaluru, India",
      badge: "FINTECH",
      bullets: [
        "Improved app scalability and startup reliability by migrating lifecycle to SceneDelegate architecture.",
        "Enabled deep-linking and faster content discovery by integrating CoreSpotlight search indexing.",
        "Enhanced modularity and unit testability by implementing dependency injection using Swinject."
      ],
      tags: ["Swift", "SceneDelegate", "CoreSpotlight", "Swinject (DI)", "FinTech"]
    },
    {
      company: "MakeMyTrip",
      role: "Senior Software Engineer (SDE-2)",
      period: "Jan 2024 – May 2025",
      location: "Bengaluru, India",
      badge: "TRAVEL",
      bullets: [
        "Shipped Zero Cancellation, Free Date Change Insurance, and Sort & Filter using SwiftUI.",
        "Accelerated feature integration by building the Unified Flights SDK using SPM and CocoaPods.",
        "Increased team productivity by leading an iOS pod and conducting Swift best-practice sessions."
      ],
      tags: ["SwiftUI", "SPM", "CocoaPods", "Combine", "Flights SDK"]
    },
    {
      company: "Nuclei",
      role: "iOS Developer (SDE-1)",
      period: "May 2021 – Dec 2023",
      location: "Bengaluru, India",
      badge: "BANKING",
      bullets: [
        "Delivered core banking features including Fund Transfer, Scan & Pay, and Onboarding.",
        "Achieved regulatory compliance by integrating UPI via NPCI CL Library and passing certification.",
        "Improved app performance and data consistency by optimizing CoreData migrations and concurrency."
      ],
      tags: ["Swift", "NPCI UPI", "CoreData Concurrency", "Scan & Pay"]
    }
  ],

  skills: [
    {
      title: "Languages & Frameworks",
      items: ["Swift", "SwiftUI", "UIKit", "Combine", "Swift Concurrency", "Observable", "CoreData", "CoreSpotlight", "APNS"]
    },
    {
      title: "Architecture & Patterns",
      items: ["MVVM", "VIPER", "MVP", "MVC", "Swinject (DI)", "SPM", "CocoaPods", "Modular SDKs", "CI/CD"]
    },
    {
      title: "Tools & Infrastructure",
      items: ["Xcode", "Git", "GitHub", "Bitbucket", "Jira", "App Store Connect", "TestFlight", "Fastlane", "CleverTap", "Gerrit"]
    },
    {
      title: "AI & Systems Tooling",
      items: ["macOS Swift 6", "HTTP(S) Proxying", "LLM Agents", "Token Optimization", "Three.js / WebGL", "TypeScript"]
    }
  ],

  openSource: [
    {
      org: "Apple & Swift Ecosystem",
      period: "2025 – Present · Upstream",
      summary: "Four merged PRs across core Swift tooling and MLX GPU execution.",
      bullets: [
        "Fixed CLI flag parsing in swift-argument-parser (#961) and setters in swift-openapi-runtime (#214).",
        "Added useDeterministicOrdering to swift-protobuf (#2159) and fixed GPU padding in mlx-swift (#467)."
      ],
      prs: [
        { label: "swift-argument-parser #961", url: "https://github.com/apple/swift-argument-parser/pull/961" },
        { label: "swift-protobuf #2159", url: "https://github.com/apple/swift-protobuf/pull/2159" },
        { label: "swift-openapi-runtime #214", url: "https://github.com/apple/swift-openapi-runtime/pull/214" },
        { label: "mlx-swift #467", url: "https://github.com/ml-explore/mlx-swift/pull/467" }
      ]
    },
    {
      org: "AppLovin, Google & Fastlane",
      period: "2025 – Present · Upstream",
      summary: "Merged fixes in C++20 caching, vulnerability scanning, and iOS signing.",
      bullets: [
        "Resolved C++20 atomic_store deprecation on shared_ptr in AppLovin's AxonCache (#57) engine.",
        "Merged fixes into Google's osv-scanner (#3049) (HTML filter) and Fastlane sigh (#30169) (iOS signing)."
      ],
      prs: [
        { label: "AxonCache #57", url: "https://github.com/AppLovin/AppLovin-MAX-React-Native/pull/488" },
        { label: "osv-scanner #3049", url: "https://github.com/google/osv-scanner/pull/3049" },
        { label: "fastlane #30169", url: "https://github.com/fastlane/fastlane/pull/30169" }
      ]
    }
  ],

  featuredProjects: [
    {
      name: "ShubhranshProxy",
      subtitle: "Native macOS · Swift 6",
      desc: "HTTP(S) debugging proxy & Charles/Proxyman alternative with SSL decrypt, Map Local, breakpoints & HAR export.",
      url: "https://github.com/shubhransh-gupta/ShubhranshProxy",
      live: "https://shubhransh-gupta.github.io/ShubhranshProxy/"
    },
    {
      name: "Courier City",
      subtitle: "3D Open-World Game · Three.js",
      desc: "Cel-shaded open-world transit simulator of 8 Indian cities with auto rickshaw physics & local trains.",
      url: "https://github.com/shubhransh-gupta/courier-city"
    },
    {
      name: "PR Forge",
      subtitle: "Autonomous AI Agent",
      desc: "Token-efficient Issue-to-PR autonomous agent with Xcode 27 iOS & Swift skills.",
      url: "https://github.com/shubhransh-gupta/pr-forge"
    },
    {
      name: "JSONLens",
      subtitle: "Developer Workbench · TypeScript",
      desc: "Fast, privacy-first JSON playground to format, validate, diff, and visualize graphs with zero uploads.",
      url: "https://github.com/shubhransh-gupta/jsonlens",
      live: "https://shubhransh-gupta.github.io/jsonlens/"
    },
    {
      name: "Cobalion",
      subtitle: "Best Innovative Project · Navi 2025",
      desc: "LLM regulatory compliance platform parsing NPCI / SEBI circulars and automatically flagging gaps.",
      url: "https://github.com/shubhransh-gupta/Compliance_Regulatory_And_Discovery_Tool"
    },
    {
      name: "POGO",
      subtitle: "Nuclei Hackathon 2022",
      desc: "Gift voucher and reward recharge platform built with Swift, Python, and MySQL for enterprise banking.",
      url: "https://github.com/shubhransh-gupta"
    }
  ],

  education: {
    school: "BNM Institute of Technology",
    degree: "B.E. in Computer Science",
    period: "Aug 2017 – Jun 2021",
    location: "Bengaluru, India",
    gpa: "8.45 / 10",
    awards: [
      "Ranked #1 at College Level on GeeksForGeeks (2021).",
      "Summer Championship Award, BNMIT (2018)."
    ]
  },

  /* Slides for the interactive ResumeDeck (replaces Video/Media player inside the CRT) */
  resumeDeck: [
    {
      id: "intro",
      label: "01 · Intro",
      kicker: "SHUBHRANSH_OS // RESUME DECK",
      title: "Shubhransh Gupta",
      subtitle: "Senior iOS Engineer · SDE-2 at Pocket FM · Bengaluru",
      accent: "#a3ff98",
      metric: "5+ YRS",
      metricSub: "Mobile Engineering",
      points: [
        "Ships high-scale iOS products reaching 50M+ daily active users.",
        "Focused on Swift, SwiftUI, performance, stability & modular SDKs.",
        "Upstream open-source contributor to Apple, Google, AppLovin & Fastlane."
      ]
    },
    {
      id: "pocketfm",
      label: "02 · Pocket FM",
      kicker: "AUG 2026 – PRESENT // BENGALURU",
      title: "Pocket FM — SDE 2",
      subtitle: "Audio Fiction Platform · Stability & Monetization",
      accent: "#ff98e7",
      metric: "99.6%",
      metricSub: "Crash-Free Sessions",
      points: [
        "Raised crash-free rate from 99.4% → 99.6% fixing critical memory leaks.",
        "Built Profile Revamp v1 & v2 with smart sign-up conversion nudges.",
        "Integrated in-stream, mid-stream & post-stream audio ad pipelines."
      ]
    },
    {
      id: "navi",
      label: "03 · Navi",
      kicker: "MAY 2025 – MAR 2026 // FINTECH",
      title: "Navi — SDE 2",
      subtitle: "App Architecture · Search & Dependency Injection",
      accent: "#98d2ff",
      metric: "DI + SD",
      metricSub: "SceneDelegate Migration",
      points: [
        "Migrated app lifecycle to SceneDelegate for reliable startup & scale.",
        "Integrated CoreSpotlight indexing for instant discovery & deep-linking.",
        "Adopted Swinject DI for clean modularity and unit testability."
      ]
    },
    {
      id: "mmt",
      label: "04 · MakeMyTrip",
      kicker: "JAN 2024 – MAY 2025 // TRAVEL TECH",
      title: "MakeMyTrip — Senior SWE",
      subtitle: "SwiftUI · Unified Flights SDK · Pod Lead",
      accent: "#ffd966",
      metric: "SDK",
      metricSub: "SPM & CocoaPods",
      points: [
        "Shipped Zero Cancellation, Free Date Change & Sort/Filter in SwiftUI.",
        "Architected Unified Flights SDK distributed via SPM and CocoaPods.",
        "Led an iOS pod and ran Swift best-practice engineering sessions."
      ]
    },
    {
      id: "nuclei",
      label: "05 · Nuclei",
      kicker: "MAY 2021 – DEC 2023 // BANKING",
      title: "Nuclei — iOS Developer",
      subtitle: "NPCI UPI Certification · CoreData Performance",
      accent: "#b8ffcb",
      metric: "UPI",
      metricSub: "NPCI Certified",
      points: [
        "Delivered Fund Transfer, Scan & Pay & banking onboarding flows.",
        "Passed regulatory certification integrating UPI via NPCI CL Library.",
        "Optimized CoreData migrations and concurrency for rock-solid data."
      ]
    },
    {
      id: "oss",
      label: "06 · Open Source",
      kicker: "2025 – PRESENT // UPSTREAM MERGES",
      title: "Apple, Google & Fastlane",
      subtitle: "7+ High-Signal Upstream PRs Merged",
      accent: "#c3a6ff",
      metric: "7+ PRs",
      metricSub: "Upstream Merged",
      points: [
        "Apple: swift-argument-parser #961, swift-protobuf #2159, swift-openapi-runtime #214.",
        "ML & C++: ml-explore/mlx-swift #467, AppLovin/AxonCache #57.",
        "Security & CI: google/osv-scanner #3049, fastlane/fastlane #30169."
      ]
    }
  ],

  /* Fallback GitHub repos (overridden/merged with live GitHub API response) */
  fallbackRepos: [
    {
      name: "courier-city",
      description: "Open-source 3D cel-shaded open-world transit simulator of 8 Indian cities in the browser using Three.js & WebGL.",
      language: "JavaScript",
      stargazers_count: 12,
      forks_count: 6,
      html_url: "https://github.com/shubhransh-gupta/courier-city",
      fork: false,
      pushed_at: "2026-12-18T20:23:32Z"
    },
    {
      name: "sketchd",
      description: "Open-source infinite canvas — Excalidraw alternative with GitHub save, zero login, and instant sharing.",
      language: "TypeScript",
      stargazers_count: 4,
      forks_count: 1,
      html_url: "https://github.com/shubhransh-gupta/sketchd",
      fork: false,
      pushed_at: "2026-12-11T15:49:40Z"
    },
    {
      name: "helios",
      description: "Morning automation for a healthy GitHub cadence — daily dev logs, real commits, no streak faking.",
      language: "TypeScript",
      stargazers_count: 3,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/helios",
      fork: false,
      pushed_at: "2026-12-11T14:24:18Z"
    },
    {
      name: "ShubhranshProxy",
      description: "Native macOS HTTP(S) debugging proxy & Charles/Proxyman alternative with SSL decryption, Map Local, breakpoints & HAR export.",
      language: "Swift",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/ShubhranshProxy",
      fork: false,
      pushed_at: "2026-12-17T16:43:35Z"
    },
    {
      name: "AuraDesk",
      description: "Free & open-source 4K Live Wallpaper, Screen Saver & Lock Screen engine for macOS with 350+ built-in 4K wallpapers.",
      language: "Swift",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/AuraDesk",
      fork: false,
      pushed_at: "2026-12-06T08:11:33Z"
    },
    {
      name: "failfast-ai",
      description: "Benchmark and adversarial testing platform for AI coding agents. Built by Shubhransh Gupta.",
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/failfast-ai",
      fork: true,
      pushed_at: "2026-12-18T19:06:44Z"
    },
    {
      name: "toknt",
      description: "Tokens? Tokn't. Local-first token optimization for AI coding agents (Cursor, Claude Code, Codex).",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/toknt",
      fork: true,
      pushed_at: "2026-12-18T19:11:25Z"
    },
    {
      name: "pr-forge",
      description: "Token-efficient PR-to-Production autonomous agent with Xcode 27 iOS & Swift skills.",
      language: "Swift",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/pr-forge",
      fork: true,
      pushed_at: "2026-12-13T07:29:41Z"
    },
    {
      name: "SmokeCode",
      description: "Autonomous Test-Driven Code Healing & Bug Patching Agent (Swift SPM, Xcode, Fastlane, Pytest).",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/SmokeCode",
      fork: true,
      pushed_at: "2026-12-11T21:22:50Z"
    },
    {
      name: "madcat",
      description: "Ship 1:1 Android, iOS & Web features from Figma + Jira to Tech Doc, Dev Test, Launch Review & Crashlytics triage.",
      language: "Markdown",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/madcat",
      fork: true,
      pushed_at: "2026-12-13T07:29:14Z"
    },
    {
      name: "deep-dossier",
      description: "Autonomous Multi-Step Research Agent.",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/deep-dossier",
      fork: true,
      pushed_at: "2026-12-11T14:14:13Z"
    },
    {
      name: "xlock",
      description: "Lock your Mac so people can watch your AI agent work but can't touch it. Touch ID to unlock.",
      language: "Swift",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/xlock",
      fork: true,
      pushed_at: "2026-12-18T19:11:43Z"
    },
    {
      name: "jsonlens",
      description: "A fast, private JSON playground for developers — paste, format, explore, and visualize JSON.",
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/jsonlens",
      fork: false,
      pushed_at: "2026-12-11T20:08:31Z"
    },
    {
      name: "spreading-aroma",
      description: "Native macOS Xcode app that transforms .zip / .xib files head-to-head into SwiftUI (powered by PR Forge).",
      language: "Swift",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/spreading-aroma",
      fork: true,
      pushed_at: "2026-11-28T10:19:03Z"
    },
    {
      name: "agastya",
      description: "Open-source, model-agnostic voice & screen AI agent for macOS.",
      language: "Swift",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/agastya",
      fork: true,
      pushed_at: "2026-12-19T15:07:54Z"
    },
    {
      name: "cv",
      description: "Personal CV/resume portfolio site on GitHub Pages with downloadable resume and professional profile.",
      language: "JavaScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/cv",
      fork: false,
      pushed_at: "2026-12-19T15:37:22Z"
    },
    {
      name: "cntra",
      description: "Contra: Vanguard — Modern 2-Player Co-op Run-and-Gun web game with WebRTC P2P online & local co-op.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/cntra",
      fork: false,
      pushed_at: "2026-12-17T16:41:45Z"
    },
    {
      name: "battle-tanks",
      description: "High-Performance 3D Arcade Tank Combat Simulator built with Three.js.",
      language: "JavaScript",
      stargazers_count: 1,
      forks_count: 1,
      html_url: "https://github.com/shubhransh-gupta/battle-tanks",
      fork: false,
      pushed_at: "2026-12-06T09:22:06Z"
    },
    {
      name: "virtualfit",
      description: "Spatial Try-On Arc — visionOS-style virtual fitting room with 3D garment arc.",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/virtualfit",
      fork: false,
      pushed_at: "2026-11-06T17:24:19Z"
    },
    {
      name: "repox-ray",
      description: "Drop your codebase. See what you inherited. 100% local browser-based security and codebase intelligence.",
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/repox-ray",
      fork: false,
      pushed_at: "2026-08-11T07:01:56Z"
    },
    {
      name: "findit",
      description: "Personal search engine for the internet you've already seen. Privacy-first, local-only Chrome extension.",
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 1,
      html_url: "https://github.com/shubhransh-gupta/findit",
      fork: false,
      pushed_at: "2026-08-11T06:32:05Z"
    },
    {
      name: "Privy",
      description: "LocalTools — Private toolbox for the web with 36+ browser-based tools. Zero uploads.",
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/Privy",
      fork: false,
      pushed_at: "2026-08-07T12:22:41Z"
    },
    {
      name: "tabzero",
      description: "Never lose what you were doing. Local-first Chrome extension for tab workspaces.",
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/tabzero",
      fork: false,
      pushed_at: "2026-08-10T07:18:11Z"
    },
    {
      name: "domdoc",
      description: "One-click Chrome extension to audit any webpage for Performance, Accessibility, SEO, and UX.",
      language: "JavaScript",
      stargazers_count: 1,
      forks_count: 0,
      html_url: "https://github.com/shubhransh-gupta/domdoc",
      fork: false,
      pushed_at: "2026-08-07T19:51:31Z"
    }
  ],

  /* Fallback Medium topics / profile highlights */
  fallbackMedium: [
    {
      title: "Engineering Articles & iOS Deep Dives",
      pubDate: "Medium · @Shubhransh-Gupta",
      description: "Read posts on SwiftUI architecture, UIKit performance, memory leaks, CoreSpotlight, and shipping mobile apps to 50M+ users.",
      link: "https://medium.com/@Shubhransh-Gupta",
      categories: ["iOS", "Swift", "Architecture"]
    },
    {
      title: "Building Autonomous AI Coding Agents & DevTools",
      pubDate: "Medium · Featured Topic",
      description: "Notes on PR Forge, SmokeCode, toknt, and practical lessons from shipping macOS & developer utilities in Swift 6 and TypeScript.",
      link: "https://medium.com/@Shubhransh-Gupta",
      categories: ["AI Agents", "DevTools", "Swift 6"]
    },
    {
      title: "Contributing Upstream to Apple, Google & Fastlane",
      pubDate: "Medium · Open Source",
      description: "How to read large codebases, write minimal targeted fixes, and land PRs in swift-argument-parser, swift-protobuf, and osv-scanner.",
      link: "https://medium.com/@Shubhransh-Gupta",
      categories: ["Open Source", "Apple", "Fastlane"]
    }
  ],

  /* Notepad bio text */
  aboutNotepad: `ABOUT_ME.TXT — Shubhransh Gupta
===========================================

Hi! I'm Shubhransh Gupta, a Senior iOS Engineer (SDE-2)
at Pocket FM in Bengaluru, India.

For the past 5+ years, I've built mobile experiences
that run at massive scale — from UPI banking at Nuclei
and Unified Flights SDKs at MakeMyTrip, to CoreSpotlight
& SceneDelegate architecture at Navi, and audio-ad
monetization + 99.6% crash-free stability at Pocket FM.

WHAT I LOVE BUILDING:
• Crisp, responsive Swift & SwiftUI interfaces
• Modular SDKs distributed via SPM & CocoaPods
• Native macOS developer tools (ShubhranshProxy, AuraDesk)
• Autonomous AI coding workflows (PR Forge, SmokeCode, toknt)
• Open-source bug fixes upstream (Apple, Google, Fastlane)

DESIGN CREDITS:
This retro CRT Desktop OS portfolio was designed with
huge inspiration and help from Sayana Chand.K (schand-k)
and the Wall of Portfolios template by Ishant Periwal.

Say hi anytime:
Email    : gupta.subhransh@gmail.com
GitHub   : https://github.com/shubhransh-gupta
LinkedIn : https://www.linkedin.com/in/shubhransh-gupta/
Medium   : https://medium.com/@Shubhransh-Gupta
Website  : https://shubhransh.is-a.dev/`,

  /* Messenger Q&A chips */
  chatPrompts: [
    {
      q: "Experience?",
      a: "I'm currently SDE-2 (iOS) at Pocket FM (Aug 2026–Present), where I pushed crash-free sessions from 99.4% → 99.6%, built Profile Revamp v1/v2, and integrated audio ads. Before that: Navi (SDE-2), MakeMyTrip (Senior SWE / pod lead), and Nuclei (iOS Developer, NPCI UPI)."
    },
    {
      q: "Open Source PRs?",
      a: "I've merged 7+ upstream PRs across Apple & friends: swift-argument-parser #961, swift-protobuf #2159, swift-openapi-runtime #214, ml-explore/mlx-swift #467, AppLovin/AxonCache #57, google/osv-scanner #3049, and fastlane/fastlane #30169!"
    },
    {
      q: "Tech Stack?",
      a: "Core: Swift, SwiftUI, UIKit, Combine, Swift Concurrency, CoreData, CoreSpotlight, APNS. Architecture: MVVM, VIPER, Swinject DI, SPM, CocoaPods. Tooling: Xcode, Fastlane, Git, TestFlight, CleverTap — plus macOS Swift 6, TypeScript & AI agents."
    },
    {
      q: "How to reach you?",
      a: "Best way is email: gupta.subhransh@gmail.com or LinkedIn (linkedin.com/in/shubhransh-gupta). You can also download my PDF resume right from the Resume Viewer or Start Menu!"
    },
    {
      q: "Design credits?",
      a: "Huge kudos to Sayana Chand.K (github.com/schand-k) for her design direction and template inspiration based on Ishant Periwal's Wall of Portfolios CRT desktop experience! She is co-authored on every commit."
    }
  ]
};
