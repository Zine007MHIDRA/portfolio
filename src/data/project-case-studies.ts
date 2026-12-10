export interface CaseStudyModule {
  file: string;
  role: string;
}

export interface CaseStudyResult {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  repoName: string;
  indexLabel: string;
  domain: string;
  title: string;
  tagline: string;
  liveUrl: string;
  repoUrl: string;
  stack: string[];
  highlights: string[];
  problem: string;
  algorithmsAndTech: {
    name: string;
    detail: string;
  }[];
  challenges: {
    title: string;
    detail: string;
  }[];
  results: CaseStudyResult[];
  architecture: CaseStudyModule[];
  screenshot?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "f1lapstratsim",
    repoName: "F1LapStratSim",
    indexLabel: "01",
    domain: "PHYSICS SIMULATION",
    title: "F1LapStratSim",
    tagline:
      "Energy-constrained point-mass Formula 1 lap time, tyre degradation, and pit-strategy simulator covering 2025 fixed-wing and 2026 active-aero regulations.",
    liveUrl: "https://f1-lap-strat-sim.vercel.app/",
    repoUrl: "https://github.com/Zine007MHIDRA/F1LapStratSim",
    stack: ["Next.js 16", "TypeScript", "React 19", "Recharts", "Python", "FastF1"],
    highlights: [
      "3-sweep forward-backward lap solver with load-sensitive tyre grip and elevation",
      "2026 active aero (Z-mode / X-mode) and ERS 4 MJ/lap clipping model",
      "Warm-up, plateau, and cliff tyre degradation across 5 compounds",
      "24 GP circuits with 100 Hz telemetry channels and 20-driver ghost comparison",
    ],
    problem:
      "Full Formula 1 team simulators are proprietary, while simple spreadsheet calculators ignore how hybrid energy depletion, load-sensitive tyre grip, and aero mode switches interact across a lap and an entire race stint. F1LapStratSim models both single-lap vehicle physics and multi-stint pit strategy across all 24 Formula 1 Grand Prix circuits in a client-side TypeScript engine (Next.js / Recharts) backed by a validated Python and FastF1 physics suite.",
    algorithmsAndTech: [
      {
        name: "Multi-Sweep Forward-Backward Quasi-Steady-State Solver",
        detail:
          "Discretizes circuits at 3 m resolution (src/engine/lapSim.ts) and runs 3 monotonic convergence sweeps with damped fixed-point corner-speed iteration, p = 1.6 friction ellipse, and lateral grip reservation during corner-exit acceleration.",
      },
      {
        name: "Load-Sensitive Tyres, Track Elevation & ISA Air Density",
        detail:
          "Computes effective grip as mu_eff = mu * (N / mg)^(-0.05), caps carbon braking at 5.5 g, computes circuit elevation profiles (trackElevation.ts), and derives air density from altitude and temperature via the ISA barometric formula.",
      },
      {
        name: "Hybrid Powertrain & ERS Clipping Pass",
        detail:
          "Runs 3 ERS state-of-charge passes around the lap for ICE + MGU-K (400 kW + 350 kW in 2026 with no MGU-H), reproducing end-of-straight clipping when the 4 MJ store depletes.",
      },
      {
        name: "Tyre Degradation & Brute-Force Pit Strategy Optimizer",
        detail:
          "Models cold warm-up, thermal plateau, and cliff drop-off across Soft, Medium, Hard, Inter, and Wet compounds with fuel burn-off (110 kg / 90 kg race trim vs. qualifying trim) and evaluates 1-stop and 2-stop windows.",
      },
    ],
    challenges: [
      {
        title: "Tyre sensitivity runaway (+50s single-lap bug)",
        detail:
          "Early degradation constants caused overextended soft tyres to lose 50+ seconds on a single lap because a 1% grip drop actually costs 0.35 to 0.40 s/lap in the physics solver. Reverse-engineered compound constants directly from measured sensitivity sweeps to match realistic 0.02 to 0.07 s/lap wear.",
      },
      {
        title: "Qualifying vs. race fuel trim separation",
        detail:
          "Reusing pole-calibrated car parameters for full race distances produced unrealistically fast stints. Splitting car_2025 and car_2026 factories into qualifying (15 kg) and race (90 to 110 kg) trims restored a realistic 4 to 5 s/lap pace delta while keeping fixed wing/gear ratios.",
      },
      {
        title: "Gear-limited top speed & closed-loop track geometry",
        detail:
          "Adding DRS pushed simulated Kemmel Straight speed to 417 km/h until per-track gear cruising caps were introduced, and turtle-graphics track segments required heading normalization (+/- 360 deg) plus distributed closing-error adjustment to form clean closed maps.",
      },
    ],
    results: [
      {
        label: "Pole Time Calibration",
        value: "~0.05 to 0.6 s",
        detail: "Matched real 2025/2026 pole benchmarks at Monza, Silverstone, and Spa-Francorchamps.",
      },
      {
        label: "Circuits & Car Eras",
        value: "24 Tracks / 2 Eras",
        detail: "Covers the full 24-circuit F1 calendar with 2025 fixed-wing + DRS and 2026 active-aero (Z-mode / X-mode) power units.",
      },
      {
        label: "Live Deployment",
        value: "Vercel Pit-Wall App",
        detail: "Live interactive simulator with sector sparklines, track map, 20-driver ghost comparison, and ERS telemetry.",
      },
    ],
    screenshot: {
      src: "/f1sim.png",
      width: 1920,
      height: 1079,
      alt: "F1LapStratSim live pit-wall simulator showing simulated lap time, sector sparklines, Bahrain GP track map, and 100 Hz speed, pedal, G-force, and ERS energy telemetry channels.",
      caption: "Live deployment at f1-lap-strat-sim.vercel.app showing simulated lap telemetry, Bahrain GP track map, and 100 Hz speed, pedal, G-force, and ERS channels.",
    },
    architecture: [
      { file: "src/engine/lapSim.ts & carModel.ts", role: "TypeScript 3-sweep forward-backward solver, ERS pass, ISA air density, and 2025/2026 powertrains" },
      { file: "src/engine/tyreModel.ts & strategyOptimizer.ts", role: "5-compound warm-up/cliff degradation and 1-stop / 2-stop pit strategy optimizer" },
      { file: "src/engine/trackElevation.ts & src/data/circuits.ts", role: "24 Grand Prix circuit segment models and elevation profile solver" },
      { file: "src/components/SimulatorView.tsx & TelemetryChart.tsx", role: "Interactive Next.js pit-wall UI, Recharts 100 Hz telemetry, and 20-driver ghost comparison" },
      { file: "car_model.py, lap_sim.py & validate_fastf1.py", role: "Reference Python physics engine, FastF1 calibration harness, and 25 regression tests" },
    ],
  },
  {
    slug: "honeygrid",
    repoName: "HoneyGrid",
    indexLabel: "02",
    domain: "SECURITY & SYSTEMS",
    title: "HoneyGrid 2.0",
    tagline:
      "Cyber deception, adversary threat intelligence, and autonomous SOAR host-containment platform deployed on Vercel Serverless and Windows.",
    liveUrl: "https://honeygrid.vercel.app",
    repoUrl: "https://github.com/Zine007MHIDRA/HoneyGrid",
    stack: ["Python", "FastAPI", "PostgreSQL / SQLite", "Leaflet", "Vercel Serverless"],
    highlights: [
      "7 decoy vectors: Web canary, PDF beacon, AWS IAM, .env, Git config, KeePass, honeyfiles",
      "Client tool signatures (cURL, sqlmap, Nmap, Burp) plus WebGL and WebRTC probes",
      "ASN, Tor exit-node, and VPN risk scoring with live Leaflet threat map",
      "Windows Firewall SOAR containment CLI, Discord/email alerts, and 4 pytest security suites",
    ],
    problem:
      "Traditional security alerts often fire only after an attacker has already pivoted through internal files or credentials. HoneyGrid plants high-credibility decoy assets across cloud endpoints and local Windows filesystems to detect reconnaissance immediately, fingerprint the adversary, and isolate hostile IPs automatically.",
    algorithmsAndTech: [
      {
        name: "Multi-Vector Canary & Honeyfile Generation",
        detail:
          "Generates cryptographic canary URLs (/t/{token_id}), decoy AWS IAM keys (~/.aws/credentials), .git/config remotes, KeePass 2.x vaults (.kdbx), .env.production backups, beacon PDFs, and local filesystem tripwires.",
      },
      {
        name: "Browser Hardware, WebRTC & Tool Signature Fingerprinting",
        detail:
          "Combines User-Agent scanner/exploit detection (cURL, sqlmap, Nikto, Nmap, Burp Suite, OWASP ZAP) in fingerprint.py with silent WebGL GPU, CPU core, memory, and WebRTC LAN IP probes on decoy triggers.",
      },
      {
        name: "ASN / VPN / Tor Risk Scoring Engine",
        detail:
          "Enriches source IPs with Tor exit-node verification and 21 cloud/hosting ASN checks to compute a 0 to 100% Adversary Threat Score before dispatching Discord and email SOC alerts.",
      },
      {
        name: "Security Hardening, MITRE Mapping & SOAR Containment",
        detail:
          "Maps triggers to MITRE ATT&CK (T1552.001, T1083, T1082, T1021), enforces auth, rate limiting, secret redaction, and audit logging, and provides Windows Firewall isolation via cli.py.",
      },
    ],
    challenges: [
      {
        title: "Unmasking reconnaissance behind proxies and VPNs",
        detail:
          "Single-IP logs give false confidence when attackers rotate residential or VPN exits. Combining server-side ASN/Tor risk scoring with client-side WebGL GPU and WebRTC probes correlates repeat actors across sessions.",
      },
      {
        title: "Bridging serverless cloud listeners with local host containment",
        detail:
          "Cloud-hosted decoys must work globally without exposing the host machine, while filesystem tripwires and firewall blocks must execute locally. Splitting the architecture into a stateless FastAPI Vercel sentinel (api/index.py) and a local Windows CLI agent keeps both planes decoupled.",
      },
    ],
    results: [
      {
        label: "Deception Coverage",
        value: "7 Decoy Vectors",
        detail: "Covers Web, AWS IAM, Git, KeePass, .env, PDF beacons, and Windows filesystem honeyfiles.",
      },
      {
        label: "Cloud & SOC UI",
        value: "Vercel Serverless",
        detail: "Live dark-mode SOC interface with Leaflet world map, risk scoring, and Discord webhooks.",
      },
      {
        label: "Security Test Suite",
        value: "4 Suites + Red Sim",
        detail: "Verified across 4 pytest security/hardening test suites plus simulate_adversary.py.",
      },
    ],
    architecture: [
      { file: "api/index.py & honeygrid/server/", role: "FastAPI canary listener (/t/{token_id}), bland 401 decoy beacon, and Leaflet SOC UI" },
      { file: "honeygrid/core/", role: "Token generators, threat intel, Tor/geo enrichment, fingerprinting, auth, redaction, and containment" },
      { file: "honeygrid/alerts & watchers/", role: "Discord and email alert dispatchers plus local Windows filesystem tripwire watcher" },
      { file: "tests/ & simulate_adversary.py", role: "Security hardening, incident drawer, geolocation, and 4-phase adversary test suites" },
    ],
    screenshot: {
      src: "/Honeygrid.png",
      width: 1920,
      height: 1045,
      alt: "HoneyGrid Sentinel web interface displaying the Plant, Trip, Identify, and Contain cyber deception workflow.",
      caption: "Live deployment at honeygrid.vercel.app presenting the Plant, Trip, Identify, and Contain workflow.",
    },
  },
  {
    slug: "aether-audiophile",
    repoName: "aether-audiophile",
    indexLabel: "03",
    domain: "FULL-STACK & DESKTOP",
    title: "Aether Audiophile",
    tagline:
      "Zero-storage music streaming app for web, Windows desktop (Electron), and Android (Capacitor) featuring LUFS normalization, synced lyrics, and a 5-band EQ.",
    liveUrl: "https://privatestudio-puce.vercel.app",
    repoUrl: "https://github.com/Zine007MHIDRA/aether-audiophile",
    stack: ["Next.js 14", "TypeScript", "Electron", "Capacitor", "Supabase", "Zustand"],
    highlights: [
      "Dual audio engine with HTTP 206 byte-range direct streaming fallback",
      "LUFS loudness targets (-16 / -14 / -11 LUFS) and 1 to 12 s crossfade blending",
      "5-band graphic EQ (60 Hz to 12 kHz), visualizer, and LRCLIB synced lyrics",
      "Web app, Supabase cloud playlists, Android Capacitor config, and Windows .exe release",
    ],
    problem:
      "Music listeners often have to choose between gigabytes of local files or cluttered web players without loudness targets, precision EQ, or cross-platform desktop and mobile packaging. Aether delivers a zero-storage audiophile interface across web, Windows desktop, and Android with cloud-synced playlists.",
    algorithmsAndTech: [
      {
        name: "Dual Audio Engine & HTTP 206 Range Proxy",
        detail:
          "Pairs embedded playback with direct streaming (/api/stream) supporting HTTP 206 partial-content byte-range seeking, live Billboard Hot 100 catalog sync, and Innertube search.",
      },
      {
        name: "LUFS Loudness Presets & Crossfade DSP",
        detail:
          "Dedicated audio-dynamics-store manages -16, -14, and -11 LUFS loudness presets with peak limiter headroom, dynamic 1 to 12 s crossfade blending, and a sleep micro-fade timer.",
      },
      {
        name: "5-Band Graphic EQ, Visualizer & Synced Lyrics",
        detail:
          "Provides a 5-band graphic equalizer (60 Hz, 250 Hz, 1 kHz, 4 kHz, 12 kHz from -12 to +12 dB) with curated presets, spectrum visualizer modes, and LRCLIB time-synced lyrics.",
      },
      {
        name: "Electron Desktop, Capacitor Android & Supabase Auth",
        detail:
          "Packages the Next.js server inside Electron (global media shortcuts and tray controls), configures Capacitor 8 Android builds, and persists user playlists with Supabase SSR auth.",
      },
    ],
    challenges: [
      {
        title: "Reliable seeking and fallback across streaming sources",
        detail:
          "Handling arbitrary seek scrubbing over proxied streams requires forwarding Range requests and returning HTTP 206 Content-Range headers in /api/stream with clean state handoff in Zustand.",
      },
      {
        title: "Consistent perceived loudness without clipping",
        detail:
          "Streaming tracks vary widely in mastering loudness; applying selectable LUFS targets (-16 / -14 / -11 LUFS) with peak limiter headroom prevents distortion during crossfades and EQ boosts.",
      },
    ],
    results: [
      {
        label: "Multi-Platform Build",
        value: "Web + Win .exe + Android",
        detail: "Live Vercel web app, ~144 MB (151 MB) portable Windows .exe release, and Capacitor Android project.",
      },
      {
        label: "Audio Processing",
        value: "-14 LUFS / 5-Band EQ",
        detail: "Selectable -16/-14/-11 LUFS presets, 1 to 12 s crossfade, and spectrum visualizer.",
      },
      {
        label: "Cloud & OS Integration",
        value: "Supabase + Tray Keys",
        detail: "Supabase Auth & playlist sync, global Windows media keys, and LRCLIB lyric seeking.",
      },
    ],
    architecture: [
      { file: "electron/main.js & capacitor.config.ts", role: "Electron Windows desktop host (tray + media keys) and Capacitor 8 Android configuration" },
      { file: "src/app/api/stream/route.ts", role: "On-demand audio stream proxy with HTTP 206 byte-range seeking" },
      { file: "src/app/api/search, home & lyrics", role: "Innertube metadata search, Billboard Hot 100 catalog, and LRCLIB synced lyrics" },
      { file: "src/lib/supabase & auth-store.ts", role: "Supabase authentication, password strength checks, and cloud playlist sync" },
      { file: "src/store/audio-dynamics-store.ts & equalizer-store.ts", role: "LUFS loudness presets, crossfade blending, and 5-band parametric EQ state" },
    ],
    screenshot: {
      src: "/aetherMUSIC.png",
      width: 1920,
      height: 1079,
      alt: "Aether Audio Studio web player showing the Discover catalog, featured track card, and bottom audio dynamics control bar.",
      caption: "Live deployment at privatestudio-puce.vercel.app showing the Aether Audio Studio player, catalog grid, and audio controls.",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug.toLowerCase() === slug.toLowerCase());
}

export function getCaseStudyByRepoName(repoName: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.repoName.toLowerCase() === repoName.toLowerCase());
}
