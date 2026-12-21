/* Facts for the homepage (resume, project READMEs, and details confirmed by Aram). Project pages live in src/content/projects. */
const GH = 'https://github.com/aram-ap/';
const WORK = [
  { when: 'May to Dec 2026', y: '2026', role: 'Research assistant', org: 'UCSC TACS', short: 'LLM climate prediction models in Python and Triton.',
    pts: ['Develops LLM climate prediction models for research, in Python and Triton.', 'Improves tokenization, adapts vector-quantized VAE encoding and decoding, and studies how to evaluate signal integrity in VQ-VAE emulators.', 'Runs on Perlmutter and Bridges, tracked in Wandb.'] },
  { when: 'Mar 2024 to May 2025', y: '2024', role: 'Software engineer', org: 'Acqubit', short: 'Led software for data analysis, networked devices and test automation.',
    pts: ['Led development of data analysis apps, network-controlled devices, background services and test automation in Java, C# and .NET.', 'Wrote software for closed-loop, image-based manufacturing with a tolerance of ±1 µ.', 'Built a Java image processing library for fast matrix heatmaps.'] },
  { when: 'Nov 2023 to Mar 2024', y: '2023', role: 'Software engineering intern', org: 'Acqubit', short: 'Embedded systems and GUI tools in Python and Java.',
    pts: ['Built embedded systems software and GUI interfaces in Python and Java.'] },
  { when: 'Aug to Nov 2023', y: '2023', role: 'NCAS aerospace scholar', org: 'NASA', short: 'Concept systems engineering for a lunar rover expedition.',
    pts: ['Concept systems engineering for a lunar rover expedition: LiDAR terrain mapping and navigation, Deep Space Network communication, radioisotope power and subsurface water detection.'] },
  { when: 'Jun to Sept 2023', y: '2023', role: 'Software and electrical engineering intern', org: 'SM Engineering Consulting', short: 'Arduino software, breadboard circuits and a robotic claw arm.',
    pts: ['Wrote Arduino software in C++ and engineered circuits on breadboards.', 'Developed a robotic claw-arm device.'] }
];
const PROJECTS = [
  { id: 'daredevil', name: 'DareDevil', year: '2026', role: 'Product owner, team of four', stack: 'Python, C++, Jetson, ESP32, KiCad', line: 'Wearable obstacle detection for people who are blind or visually impaired.', url: GH + 'daredevil' },
  { id: 'atlas', name: 'RockSat-X 2025: ATLAS', year: '2025', role: 'Lead electrical engineer', stack: 'KiCad, C++, Python, LiDAR', line: 'LiDAR scanner and main flight computer for a NASA sounding rocket payload. Met minimum success criteria.', url: GH + 'NASA-RockSatX-2025' },
  { id: 'chrisbox', name: 'Mini Chris Box', year: '2025', role: 'Lead engineer', stack: 'KiCad, C++, PyQt6', line: 'Payload test box with six programmable power outputs, each rated 6 A at 32 V.', url: GH + 'MiniChrisBoxPowerAnalyzer' },
  { id: 'rsx24', name: 'RockSat-X 2024', year: '2024', role: 'Lead software engineer', stack: 'C++, Python', line: 'Flight software for a three-capsule payload flown from Wallops.', url: GH + 'COCRockSatX2024' },
  { id: 'pyg', name: 'pyg-engine', year: '2025', role: 'Author', stack: 'Rust, Python, wgpu', line: 'Python game engine on a Rust and GPU core, about 2.26x the frame rate of pygame in its benchmark.', url: GH + 'pyg-engine' },
  { id: 'tclock', name: 'tclock', year: '2026', role: 'Author', stack: 'Python', line: 'Big-digit terminal clock and countdown with 27 digit styles and 45 themes.', url: GH + 'tclock' },
  { id: 'oca', name: 'OCA', year: '2026', role: 'Software architect', stack: 'Python, Docker, Ollama', line: 'On-call agent that diagnoses and fixes incidents without data leaving the machine.', url: GH + 'oca' },
  { id: 'llamaui', name: 'LlamaUI', year: '2026', role: 'Author', stack: 'Rust, Iced', line: 'Keyboard-first desktop chat app for local Ollama models.', url: GH + 'LlamaUI' },
  { id: 'arm', name: '5-axis robotic arm', year: '2024', role: 'Author', stack: 'Fusion 360, Python, Jetson', line: '3D-printed arm designed to lift 2 kg, with a custom planetary gearbox.', url: GH + '5-DOF-Robotic-Arm' }
];
const PAGES = { daredevil: 'daredevil', atlas: 'nasa-rocksat-2025', chrisbox: 'mini-chris-box', rsx24: 'nasa-rocksat-2024', pyg: 'pyg-engine', tclock: 'tclock', oca: 'oca', llamaui: 'llamaui', arm: 'robotic-arm' };
PROJECTS.forEach(p => p.page = '/projects/' + PAGES[p.id] + '/');
const BOOT = ['board  RockSat-X 2025 flight computer', 'mount  /about  /work  /projects', 'load   daredevil  wrist module', 'load   atlas  mini-chris-box', 'load   pyg-engine  tclock  oca', 'link   aram@apra.dev'];
