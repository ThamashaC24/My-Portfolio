// Central configuration & content for Thamasha Chathubhashana's IoT Portfolio.
// Update placeholder URLs (github, linkedin, cvUrl) here when ready.

export const PROFILE = {
  brand: 'TC.Portfolio',
  nodeId: 'NODE_UoV_01',
  name: 'Thamasha Chathubhashana',
  shortName: 'Thamasha',
  degree: 'BICT (Hons)',
  university: 'University of Vavuniya',
  location: 'Vavuniya · Sri Lanka',
  roleHeadline: 'IoT Developer · Embedded Systems Engineer',
  rotatingPhrases: [
    'IoT Developer · Embedded Systems Engineer',
    'Designing Sensor-Driven Control Logic',
    'Bridging Hardware, Firmware & Dashboards',
    'Exploring Mechatronics & Telemetry Systems',
  ],
  bioSummary:
    'BICT (Hons) undergraduate at the University of Vavuniya passionate about building reliable embedded systems, mechatronic automation, and connected IoT solutions—from Proteus circuit simulation and microcontroller firmware to real-time monitoring dashboards.',
  availability: 'Open to Internships & IoT Collaborations',
  responseTime: 'Usually responds within 24 hours',
  email: 'thamashachathubhashana@gmail.com',
  // Placeholders — replace with your actual profile links
  github: 'https://github.com/ThamashaC24',
  githubHandle: 'https://github.com/ThamashaC24',
  linkedin: 'https://linkedin.com/in/your-linkedin-profile',
  linkedinHandle: 'https://linkedin.com/in/your-linkedin-profile  ',
  cvUrl: '', // Add your verified CV in public/ and enter its filename.
};

export const MARQUEE_ITEMS = [
  { name: 'Arduino Uno', tag: 'MCU' },
  { name: 'ESP32', tag: 'Wi-Fi / BLE' },
  { name: 'STM32', tag: 'Embedded' },
  { name: 'Embedded C/C++', tag: 'Firmware' },
  { name: 'Proteus', tag: 'Circuit Sim' },
  { name: 'AutoCAD', tag: 'CAD' },
  { name: 'Ultrasonic & Flame', tag: 'Sensors' },
  { name: 'Servos & Relays', tag: 'Actuators' },
  { name: 'MQTT / HTTP', tag: 'Telemetry' },
  { name: 'CAN Bus / OBD-II', tag: 'Automotive' },
  { name: 'Java & C#', tag: 'OOP / Desktop' },
  { name: 'HTML / CSS / JS', tag: 'Dashboards' },
  { name: 'SQL Server', tag: 'Database' },
  { name: 'Figma', tag: 'UI Design' },
  { name: 'Git & GitHub', tag: 'VCS' },
];

export const INTEREST_PILLARS = [
  {
    id: 'mechatronics',
    title: 'Mechatronics & Control Systems',
    badge: 'Hardware + Mechanics',
    accent: 'emerald',
    description:
      'Microcontrollers (ESP32, Arduino, STM32), actuators, motor control, circuit simulation (Proteus), and seamless mechanical-electronic integration.',
    tags: ['Arduino / ESP32 / STM32', 'Motor & Servo Control', 'Proteus Simulation'],
  },
  {
    id: 'automotive',
    title: 'Automotive IoT & Telemetry',
    badge: 'CAN Bus & Diagnostics',
    accent: 'amber',
    description:
      'Vehicle diagnostics (CAN bus / OBD-II concepts), GPS tracking, real-time engine and sensor telemetry, and smart vehicle safety alerts.',
    tags: ['CAN Bus / OBD-II', 'GPS Telemetry', 'Safety Alerts'],
  },
  {
    id: 'agriculture',
    title: 'Smart Agriculture',
    badge: 'Wireless Sensor Nodes',
    accent: 'teal',
    description:
      'Automated irrigation, soil and climate monitoring, low-power wireless sensor nodes, and data-driven crop environment optimization.',
    tags: ['Automated Irrigation', 'Soil & Climate', 'Wireless Nodes'],
  },
  {
    id: 'automation',
    title: 'Smart Automation',
    badge: 'PLC-Style & Dashboards',
    accent: 'cyan',
    description:
      'Relay and PLC-style logic control, deterministic sensor-driven workflows, and web or mobile dashboard monitoring over MQTT and HTTP.',
    tags: ['Relay Logic', 'MQTT / HTTP', 'Live Dashboards'],
  },
];

export const HERO_TELEMETRY_NODES = [
  {
    id: 'classroom',
    label: 'Classroom Node',
    board: 'Arduino Uno R3',
    protocol: 'Digital I/O + PWM',
    status: 'ONLINE',
    actionLabel: 'Toggle Flame / Occupancy Test',
    initialState: {
      occupancy: true,
      distanceCm: 42,
      flameDetected: false,
      servoAngle: 90,
      relayPower: 'ON',
    },
  },
  {
    id: 'agri',
    label: 'Agri-Sense Node',
    board: 'ESP32 + LoRa',
    protocol: 'MQTT · QoS 1',
    status: 'STREAMING',
    actionLabel: 'Simulate Dry Soil Trigger',
    initialState: {
      soilMoisture: 64,
      tempC: 29.4,
      humidityPct: 71,
      pumpRelay: 'IDLE',
      rssiDbm: -72,
    },
  },
  {
    id: 'auto',
    label: 'Vehicle CAN Node',
    board: 'STM32 + CAN',
    protocol: 'CAN 500kbps',
    status: 'TELEMETRY',
    actionLabel: 'Simulate High-Temp Alert',
    initialState: {
      rpm: 2150,
      coolantC: 88,
      batteryV: 13.8,
      speedKmh: 54,
      alertFlag: 'NORMAL',
    },
  },
];

export const CORE_KPIS = [
  { value: '4', label: 'Core IoT Domains', sub: 'Mechatronics to Telemetry' },
  { value: 'C / C++', label: 'Firmware Foundation', sub: 'Microcontroller Logic' },
  { value: 'Proteus', label: 'Circuit Verification', sub: 'Pre-Hardware Testing' },
  { value: 'End-to-End', label: 'Sensor to Dashboard', sub: 'Hardware + Software' },
];

export const FOCUS_TABS = [
  {
    id: 'embedded',
    title: 'Embedded & Mechatronics',
    badge: 'Sense → Process → Actuate',
    domainFocus:
      'Designing deterministic microcontroller workflows that read real-world physical signals, filter noisy sensor inputs, and safely drive relays, servos, and motors.',
    lifecycle: [
      { step: '01', name: 'Signal Acquisition', detail: 'Ultrasonic, flame, analog & digital sensor interfacing' },
      { step: '02', name: 'Proteus & Firmware', detail: 'Circuit schematic validation and Embedded C/C++ logic' },
      { step: '03', name: 'Physical Actuation', detail: 'PWM servo positioning and relay power switching' },
    ],
    capabilities: [
      'Microcontroller GPIO, PWM & sensor calibration',
      'Proteus circuit simulation & schematic testing',
      'AutoCAD technical & mechanical layout drawing',
      'Relay & actuator protection and fail-safe triggers',
    ],
    highlightMetric: 'Arduino + Proteus',
    highlightSub: 'Validated Hardware Flow',
  },
  {
    id: 'iot-telemetry',
    title: 'IoT & Telemetry Systems',
    badge: 'Edge Node → Protocol → Cloud',
    domainFocus:
      'Architecting connected node topologies for Smart Agriculture, Automotive diagnostics, and Smart Automation using lightweight messaging and telemetry protocols.',
    lifecycle: [
      { step: '01', name: 'Edge Node Sensing', detail: 'ESP32 / STM32 telemetry capture & packet framing' },
      { step: '02', name: 'Transport Layer', detail: 'MQTT / HTTP payloads and CAN-bus frame concepts' },
      { step: '03', name: 'Monitoring & Alerts', detail: 'Threshold rules, safety flags & dashboard updates' },
    ],
    capabilities: [
      'MQTT / HTTP telemetry payload structuring',
      'CAN bus & OBD-II diagnostic concepts',
      'Automated irrigation & climate control loops',
      'Real-time fault detection & safety alert triggers',
    ],
    highlightMetric: 'MQTT / CAN',
    highlightSub: 'Telemetry Architecture',
  },
  {
    id: 'interfaces',
    title: 'IoT Dashboards & Software',
    badge: 'Data → Storage → Operator UI',
    domainFocus:
      'Building clean desktop and web interfaces that turn raw hardware streams into actionable controls, historical logs, and intuitive operator dashboards.',
    lifecycle: [
      { step: '01', name: 'UI Prototyping', detail: 'Wireframing control panels and status views in Figma' },
      { step: '02', name: 'App & Web Layer', detail: 'HTML/CSS/JS web UIs and C# Windows Forms tools' },
      { step: '03', name: 'Structured Storage', detail: 'SQL / SQL Server logging for sensor & event history' },
    ],
    capabilities: [
      'Responsive web dashboards (HTML5, CSS3, JavaScript)',
      'Desktop utility apps in C# (Windows Forms) & Java',
      'Relational data modeling in SQL / SQL Server',
      'Git & GitHub collaborative version control',
    ],
    highlightMetric: 'Web + C# + SQL',
    highlightSub: 'Operator Control Layer',
  },
];

export const TECH_ECOSYSTEM = [
  {
    id: 'embedded',
    label: 'Embedded & Hardware',
    summary: 'Microcontroller programming, sensor/actuator interfacing, circuit simulation, and engineering CAD.',
    tools: [
      { name: 'Arduino Uno', level: 88, status: 'hands-on', note: 'Embedded C/C++, GPIO, PWM, interrupts' },
      { name: 'Ultrasonic & Flame Sensors', level: 85, status: 'hands-on', note: 'Proximity, occupancy & safety triggers' },
      { name: 'Servos & Relay Modules', level: 84, status: 'hands-on', note: 'Actuation & load power switching' },
      { name: 'Proteus Simulation', level: 82, status: 'hands-on', note: 'Circuit design & firmware verification' },
      { name: 'AutoCAD', level: 76, status: 'hands-on', note: '2D/3D engineering & enclosure drawing' },
      { name: 'ESP32 & STM32', level: 65, status: 'exploring', note: 'Wi-Fi/BLE nodes & ARM control systems' },
    ],
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    summary: 'Low-level systems and firmware languages paired with object-oriented desktop application development.',
    tools: [
      { name: 'C', level: 84, status: 'hands-on', note: 'Structured logic, memory & embedded fundamentals' },
      { name: 'C++', level: 82, status: 'hands-on', note: 'Arduino firmware & modular OOP' },
      { name: 'C# (Windows Forms)', level: 78, status: 'hands-on', note: 'Desktop control tools & GUI apps' },
      { name: 'Java', level: 76, status: 'hands-on', note: 'OOP architecture & core problem solving' },
    ],
  },
  {
    id: 'web',
    label: 'Web & IoT Interfaces',
    summary: 'Frontend web technologies and UI/UX prototyping for monitoring dashboards and device control views.',
    tools: [
      { name: 'HTML5', level: 85, status: 'hands-on', note: 'Semantic structure for IoT web panels' },
      { name: 'CSS3', level: 80, status: 'hands-on', note: 'Responsive layouts & status styling' },
      { name: 'JavaScript', level: 76, status: 'hands-on', note: 'Interactive controls & live DOM updates' },
      { name: 'Figma', level: 78, status: 'hands-on', note: 'Dashboard wireframes & UI prototyping' },
    ],
  },
  {
    id: 'tools',
    label: 'Databases & Dev Tools',
    summary: 'Database management, embedded/desktop IDEs, and collaborative source control workflows.',
    tools: [
      { name: 'Arduino IDE', level: 90, status: 'hands-on', note: 'Firmware compilation & serial debugging' },
      { name: 'Visual Studio', level: 82, status: 'hands-on', note: 'C# / C++ development & debugging' },
      { name: 'SQL / SQL Server', level: 75, status: 'hands-on', note: 'Schema design & basic telemetry queries' },
      { name: 'Git & GitHub', level: 78, status: 'hands-on', note: 'Branching, commits & team collaboration' },
      { name: 'MQTT / Node-RED', level: 60, status: 'exploring', note: 'Pub/sub messaging & flow dashboards' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smart-classroom',
    category: 'completed',
    statusLabel: 'Completed · Electronics Module',
    title: 'Smart Classroom System',
    subtitle: 'Automated Occupancy, Safety & Power Control Architecture',
    role: 'Team Member · Hardware & Automation Developer',
    domain: 'Smart Automation & Embedded Systems',
    summary:
      'A microcontroller-driven classroom automation and safety system built on Arduino Uno. Ultrasonic sensors detect room occupancy and proximity while fire/flame sensors monitor hazards in real time—driving servo actuators, safety alerts, and relay-controlled classroom devices.',
    metrics: [
      { label: 'Controller', value: 'Arduino Uno' },
      { label: 'Sensors', value: 'Ultrasonic + Flame' },
      { label: 'Actuators', value: 'Servo + Relays' },
      { label: 'Status', value: 'Module Delivered' },
    ],
    challenge:
      'Coordinating multi-sensor polling without blocking real-time safety interrupts, ensuring fire/flame alerts immediately override normal occupancy-based relay and servo states.',
    architectureFlow: [
      { stage: 'Input Layer', detail: 'Ultrasonic Sensor (occupancy/proximity) + Fire/Flame Sensor (hazard detection)' },
      { stage: 'Control Core', detail: 'Arduino Uno (Embedded C/C++) priority state evaluation & debounce logic' },
      { stage: 'Actuation Layer', detail: 'Servo Motors (mechanical gate/vent control) + Relay Modules (power/device switching & alerts)' },
    ],
    tags: [
      'Arduino Uno',
      'Embedded C/C++',
      'Ultrasonic Sensor',
      'Fire/Flame Sensor',
      'Servo Motors',
      'Relay Modules',
      'Proteus',
    ],
    githubUrl: '', // Placeholder — add repo link when public
  },
  {
    id: 'agri-node',
    category: 'prototype',
    statusLabel: 'Lab Prototype · Smart Agriculture',
    title: 'Agri-Sense Automated Irrigation Node',
    subtitle: 'Wireless Soil, Climate & Pump Relay Control Concept',
    role: 'System Designer · Concept & Simulation',
    domain: 'Smart Agriculture',
    summary:
      'An IoT field node architecture designed to monitor soil moisture, ambient temperature, and humidity, automatically triggering irrigation relays when moisture drops below crop thresholds while reporting telemetry over MQTT.',
    metrics: [
      { label: 'Target MCU', value: 'ESP32' },
      { label: 'Protocol', value: 'MQTT / HTTP' },
      { label: 'Control', value: 'Auto Pump Relay' },
      { label: 'Stage', value: 'Prototype' },
    ],
    challenge:
      'Preventing rapid relay chattering near moisture threshold boundaries using hysteresis control and safe dry-run pump timeouts.',
    architectureFlow: [
      { stage: 'Field Sensors', detail: 'Capacitive Soil Moisture + Climate Temp/Humidity readings' },
      { stage: 'Edge Logic', detail: 'ESP32 threshold evaluation with hysteresis & dry-run protection' },
      { stage: 'Cloud & Pump', detail: 'Relay valve actuation + MQTT JSON payload to monitoring dashboard' },
    ],
    tags: ['ESP32', 'Smart Agriculture', 'MQTT', 'Relay Logic', 'Proteus', 'Web Dashboard'],
    githubUrl: '',
  },
  {
    id: 'auto-telemetry',
    category: 'prototype',
    statusLabel: 'Concept Build · Automotive IoT',
    title: 'Vehicle Telemetry & Safety Alert Monitor',
    subtitle: 'CAN-Bus Diagnostics, GPS & Engine Health Concept',
    role: 'Embedded & Desktop Architect',
    domain: 'Automotive IoT',
    summary:
      'A conceptual telemetry pipeline inspired by OBD-II / CAN-bus diagnostics—capturing vehicle speed, RPM, coolant temperature, and GPS coordinates to surface real-time safety warnings on a C# desktop / web dashboard backed by SQL Server.',
    metrics: [
      { label: 'Bus Concept', value: 'CAN / OBD-II' },
      { label: 'Tracking', value: 'GPS + Engine' },
      { label: 'UI Layer', value: 'C# / Web UI' },
      { label: 'Stage', value: 'Concept' },
    ],
    challenge:
      'Filtering high-frequency telemetry packets into lightweight threshold events so critical thermal or voltage alerts stand out immediately.',
    architectureFlow: [
      { stage: 'Vehicle Bus', detail: 'Simulated CAN-bus frames (RPM, Coolant Temp, Battery Voltage) + GPS' },
      { stage: 'Gateway Parser', detail: 'STM32 / C++ frame decoding & safety anomaly detection' },
      { stage: 'Operator Console', detail: 'C# Windows Forms / Web telemetry viewer with SQL Server event logs' },
    ],
    tags: ['STM32', 'CAN Bus', 'OBD-II Concepts', 'GPS', 'C# WinForms', 'SQL Server'],
    githubUrl: '',
  },
];

export const WORKBENCH_LOGS = [
  '[14:02:11] [BOOT] ESP32-WROOM-32 initialized @ 240MHz | COM4 115200 baud',
  '[14:02:12] [SIM]  Proteus schematic check: Relay driver optocoupler OK',
  '[14:02:14] [NODE] Classroom_Uno -> Ultrasonic: 44cm | Flame: SAFE | Relay: ACTIVE',
  '[14:02:16] [MQTT] Connecting broker.local:1883 ... ACK (QoS 1)',
  '[14:02:18] [AGRI] Payload tx: {"soil_pct": 58, "temp_c": 29.2, "pump": "STANDBY"}',
  '[14:02:20] [CAN ] ID:0x7E8 -> RPM: 2140 | Coolant: 87C | Batt: 13.8V [OK]',
  '[14:02:23] [SQL ] Telemetry batch logged (3 records -> IoT_TelemetryDB)',
  '[14:02:25] [SYS ] Watchdog timer refreshed | Free heap: 214 KB',
];

export const PHILOSOPHY_PILLARS = [
  {
    title: 'Fail-Safe Hardware Logic',
    description:
      'Physical systems interact with power and motion—safety sensors like fire detection must always take deterministic priority over routine automation.',
  },
  {
    title: 'Simulate Before Soldering',
    description:
      'Validating schematics and pin logic in Proteus and AutoCAD first reduces hardware faults, protects components, and speeds up physical prototyping.',
  },
  {
    title: 'Hardware-to-Human Clarity',
    description:
      'Raw sensor voltages mean little without context. Pairing embedded firmware with clean C# or web dashboards turns telemetry into clear decisions.',
  },
];

export const MILESTONES = [
  {
    year: 'Current',
    title: 'BICT (Hons) Undergraduate',
    org: 'University of Vavuniya',
    detail: 'Building core foundations across embedded systems, programming (C, C++, Java, C#), databases, and web interfaces.',
  },
  {
    year: 'Electronics',
    title: 'Smart Classroom System',
    org: 'Group Hardware Project',
    detail: 'Developed Arduino Uno automation combining ultrasonic occupancy, flame safety alerts, servo actuation, and relay control.',
  },
  {
    year: 'Next Focus',
    title: 'ESP32, STM32 & MQTT Telemetry',
    org: 'Self-Directed IoT Lab',
    detail: 'Expanding into wireless sensor nodes for Smart Agriculture and CAN-bus / OBD-II concepts for Automotive IoT.',
  },
];


