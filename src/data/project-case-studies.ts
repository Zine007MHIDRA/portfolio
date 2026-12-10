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
    stack: ["Python", "NumPy", "TypeScript", "Next.js", "FastF1"],
    highlights: [
      "Multi-sweep forward-backward lap solver with load-sensitive tyre grip",
      "2026 active aero (Z-mode / X-mode) and ERS 4 MJ/lap clipping model",
      "Warm-up, plateau, and cliff tyre degradation across 5 compounds",
      "Live pit-wall simulator with sector sparklines, ghost car, and 100 Hz telemetry",
    ],
    problem:
      "Full Formula 1 team simulators are proprietary, while simple spreadsheet calculators ignore how hybrid energy depletion, load-sensitive tyre grip, and aero mode switches interact across a lap and an entire race stint. F1LapStratSim models both single-lap vehicle physics and multi-stint pit strategy in an interactive Python engine and Streamlit web app across 9 circuits.",
    algorithmsAndTech: [
      {
        name: "Multi-Sweep Forward-Backward Quasi-Steady-State Solver",
        detail:
          "Runs 3 monotonic convergence sweeps (lap_sim.py) with damped fixed-point corner-speed iteration, p = 1.6 friction ellipse, and lateral grip reservation during corner-exit acceleration.",
      },
      {
        name: "Load-Sensitive Tyres & ISA Air Density",
        detail:
          "Computes effective grip as mu_eff = mu * (N / mg)^(-0.05), caps carbon braking at 5.5 g, and derives per-circuit air density from altitude and track temperature via the ISA barometric formula.",
      },
      {
        name: "Hybrid Powertrain & ERS Clipping Pass",
        detail:
          "Integrates battery state-of-charge around the lap (_integrate_ers) for ICE + MGU-K (400 kW + 350 kW in 2026 with no MGU-H), reproducing end-of-straight clipping when the 4 MJ store depletes.",
      },
      {
        name: "Tyre Degradation & Brute-Force Pit Strategy Optimizer",
        detail:
          "Models cold warm-up, thermal plateau, and cliff drop-off across Soft, Medium, Hard, Inter, and Wet compounds with fuel burn-off (110 kg / 90 kg race trim vs. 15 kg qualifying trim) and evaluates 1-stop and 2-stop windows.",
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
        value: "9 Tracks / 2 Eras",
        detail: "Supports 2025 fixed-wing + DRS and 2026 active-aero (Z-mode / X-mode) power units.",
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
      { file: "car_model.py", role: "Point-mass vehicle parameters, ISA air density, 2025/2026 aero & hybrid powertrains" },
      { file: "lap_sim.py", role: "3-sweep forward-backward solver, friction ellipse, and ERS state-of-charge pass" },
      { file: "tyre_model.py", role: "Warm-up, thermal plateau, and cliff curves weighted by circuit tyre stress" },
      { file: "race_sim.py & strategy_optimizer.py", role: "Lap-by-lap fuel burn-off simulation and 1-stop / 2-stop search" },
      { file: "track_geometry.py & map_viz.py", role: "Closed-loop (x, y) reconstruction and Plotly animated speed replay" },
      { file: "validate_fastf1.py", role: "Multi-circuit calibration harness comparing simulated traces vs. FastF1 telemetry" },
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
    stack: ["Python", "FastAPI", "Vercel Serverless", "Leaflet", "Windows Firewall"],
    highlights: [
      "7 decoy vectors: Web canary, AWS IAM, Git config, KeePass, .env, PDF, honeyfiles",
      "ASN, VPN/Tor scoring and WebGL / WebRTC browser hardware fingerprinting",
      "Real-time dark-mode SOC dashboard with live Leaflet world threat map",
      "Automated Windows Firewall SOAR containment CLI and post-mortem reports",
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
        name: "Browser Hardware & WebRTC LAN Fingerprinting",
        detail:
          "Captures WebGL GPU renderer strings, screen resolution, CPU core count, timezone, and WebRTC local LAN IP leaks silently when a decoy endpoint is opened.",
      },
      {
        name: "ASN / VPN / Tor Risk Scoring Engine",
        detail:
          "Enriches source IPs with commercial VPN, Tor exit node, and datacenter ASN checks to compute a 0 to 100% Adversary Risk Score before dispatching Discord SOC alerts.",
      },
      {
        name: "MITRE ATT&CK Mapping & SOAR Containment",
        detail:
          "Maps triggers to T1552.001, T1083, T1082, and T1021, and provides Windows Firewall isolation commands (cli.py isolate-ip) plus automated executive post-mortem reports.",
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
        label: "Automated Testing",
        value: "4-Phase Red Team Sim",
        detail: "Verified end-to-end via simulate_adversary.py (curl recon, proxy unmask, .env scrape, WebRTC probe).",
      },
    ],
    architecture: [
      { file: "api/index.py & vercel.json", role: "Serverless FastAPI canary listener (/t/{token_id}) and SOC web dashboard" },
      { file: "cli.py", role: "Decoy generator, listener, Windows honeyfile watcher, and SOAR firewall blocker" },
      { file: "simulate_adversary.py", role: "4-phase automated adversary verification harness" },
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
      "Zero-storage music streaming web app and Windows Electron desktop client featuring real-time LUFS normalization, synced lyrics, and a 10-band EQ.",
    liveUrl: "https://privatestudio-puce.vercel.app",
    repoUrl: "https://github.com/Zine007MHIDRA/aether-audiophile",
    stack: ["Next.js 14", "TypeScript", "Electron", "Zustand", "Tailwind CSS"],
    highlights: [
      "Dual audio engine with HTTP 206 byte-range direct streaming fallback",
      "Real-time -14 LUFS loudness normalization with peak limiter headroom",
      "10-band graphic EQ, dynamic crossfade, and multi-mode spectrum visualizer",
      "Shipped as both a Vercel web app and a 174 MB portable Windows .exe",
    ],
    problem:
      "Desktop music players either require gigabytes of local files or wrap cluttered web players without consistent loudness leveling, system media keys, or precision EQ. Aether delivers an audiophile-focused interface across web and Windows desktop with zero local storage footprint.",
    algorithmsAndTech: [
      {
        name: "Dual Audio Engine & HTTP 206 Range Proxy",
        detail:
          "Pairs embedded Chromium playback with a seamless fallback to direct lossless-style streaming (/api/stream) supporting HTTP 206 byte-range seeking and YouTube Music resolution via Innertube.",
      },
      {
        name: "Real-Time LUFS Loudness & Crossfade DSP",
        detail:
          "Dedicated audio-dynamics-store estimates real-time LUFS loudness, levels tracks toward a -14 LUFS target with peak limiter headroom, and blends track transitions with dynamic crossfade and a sleep micro-fade.",
      },
      {
        name: "10-Band EQ, Spectrum Visualizer & Synced Lyrics",
        detail:
          "Integrates preamp and 10-band parametric EQ controls, high-FPS bars/wave/radial spectrum modes, and clickable time-synced lyrics powered by LRCLIB.",
      },
      {
        name: "Electron Desktop Packaging",
        detail:
          "Wraps the Next.js server inside electron/main.js with Windows global media key shortcuts (Play/Pause, Next, Previous), system tray integration, and portable .exe / NSIS builds.",
      },
    ],
    challenges: [
      {
        title: "Reliable seeking and fallback across streaming sources",
        detail:
          "Handling arbitrary seek scrubbing over proxied streams requires proper HTTP 206 partial-content byte-range handling in /api/stream combined with clean state handoff inside Zustand stores.",
      },
      {
        title: "Consistent perceived loudness without clipping",
        detail:
          "Streaming tracks vary widely in mastering loudness; estimating LUFS in real time while reserving peak limiter headroom prevents distortion when crossfading or boosting EQ bands.",
      },
    ],
    results: [
      {
        label: "Cross-Platform Delivery",
        value: "Web + 174 MB .exe",
        detail: "Live Next.js deployment on Vercel plus standalone Aether-1.0.0-Portable.exe on GitHub Releases.",
      },
      {
        label: "Audio Processing",
        value: "-14 LUFS / 10-Band EQ",
        detail: "Real-time loudness leveling, crossfade blending, and bars/wave/radial spectrum visualizer.",
      },
      {
        label: "OS Integration",
        value: "Tray & Media Keys",
        detail: "Global Windows media controls and instant LRCLIB synchronized lyric seeking.",
      },
    ],
    architecture: [
      { file: "electron/main.js", role: "Desktop host with embedded Next.js server, tray, and global media shortcuts" },
      { file: "src/app/api/stream/route.ts", role: "On-demand audio stream proxy with HTTP 206 byte-range seeking" },
      { file: "src/app/api/search & lyrics", role: "Innertube metadata search and LRCLIB synchronized lyrics endpoints" },
      { file: "src/store/player-store.ts", role: "Zustand playback queue, repeat, shuffle, and vault state" },
      { file: "src/store/audio-dynamics-store.ts", role: "Real-time LUFS loudness normalization and crossfade blending" },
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
