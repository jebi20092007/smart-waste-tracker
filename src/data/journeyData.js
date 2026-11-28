// Innovation Journey Data for INNOVATORS CREW

export const journeyPhases = [
  {
    phase: "01",
    phaseLabel: "PHASE 01",
    title: "PROBLEM DISCOVERY",
    subtitle: "Observing Community Friction & Environmental Challenges",
    image: "/images/circuit-wiring-leds.jpg",
    bulletPoints: [
      "Identifying overflowing waste bins in public community areas and college walkways.",
      "Understanding manual waste management problems: blind inspection rounds, wasted fuel, and delayed collections.",
      "Recognizing environmental and hygiene concerns: foul smells, pest infestation, and unmonitored organic decay gases."
    ],
    narrative: "Our journey began with direct observation on campus and surrounding neighborhoods. We witnessed bins overflowing during afternoon peak hours while municipal sanitation vehicles frequently inspected bins that were practically empty. This clear operational disconnect convinced INNOVATORS CREW that scheduled collection without real-time sensory data is fundamentally inefficient."
  },
  {
    phase: "02",
    phaseLabel: "PHASE 02",
    title: "IDEATION AND PLANNING",
    subtitle: "Conceptualizing the Multi-Sensor IoT Framework",
    image: "/images/esp32-breadboard.jpg",
    bulletPoints: [
      "Brainstorming IoT-based solutions to automate waste monitoring.",
      "Selecting suitable sensors: HC-SR04 ultrasonic for fill level, HW-201 IR for chute jams, MQ-4 for methane, and NEO-6M for geolocation.",
      "Planning the hardware architecture, power distribution rails, and GPIO pin assignments.",
      "Identifying required technologies: ESP32 micro-controller, C/C++ firmware, and modern web frontend interfaces."
    ],
    narrative: "Rather than relying on a single metric, we decided on a multi-dimensional sensory approach. We realized that a bin could be physically choked at the lid (detectable by IR) even if the bottom wasn't full, or could emit dangerous methane fumes from decomposing organic matter (detectable by MQ-4). We planned out the pin assignments and electrical safety margins."
  },
  {
    phase: "03",
    phaseLabel: "PHASE 03",
    title: "HARDWARE PROTOTYPING",
    subtitle: "Hands-on Breadboard Assembly & Circuit Realization",
    image: "/images/ultrasonic-sensor.jpg",
    bulletPoints: [
      "Setting up the ESP32 development board on a full-size solderless breadboard.",
      "Connecting sensors using DuPont jumper wires and establishing 5V/3.3V power rails.",
      "Integrating LEDs and servo motor mechanisms for visual status signaling and lid actuation.",
      "Building the physical prototype with modular sensor brackets and cable harnesses."
    ],
    narrative: "In our hardware lab, we transitioned schematics into tangible hardware. We wired the HC-SR04 ultrasonic transceiver, tuned the HW-201 IR obstacle comparator, soldered header pins where necessary, and linked status indicator LEDs through current-limiting resistors to protect the ESP32 GPIOs."
  },
  {
    phase: "04",
    phaseLabel: "PHASE 04",
    title: "SOFTWARE DEVELOPMENT",
    subtitle: "Designing the Monitoring Interface & Dashboard Experience",
    image: "/images/app-dashboard-screenshot.jpg",
    bulletPoints: [
      "Designing the responsive React application with a soothing pastel environmental design system.",
      "Developing the user interface with distinct routing for Design Thinking, Hardware BOM, and Fleet telemetry.",
      "Creating the monitoring dashboard showcasing Active Fleet, distance measurements, and alert logs.",
      "Organizing the sensor information visually with color-coded thresholds (Normal, Nearly Full, Critical, Offline)."
    ],
    narrative: "Raw sensor numbers mean little without clear human-centered presentation. We built an intuitive frontend application showcasing fleet overview cards, fill-level progress bars, gas concentration monitors, and automated alerts. The interface features a clean pastel sage and mint aesthetic that reflects environmental stewardship."
  },
  {
    phase: "05",
    phaseLabel: "PHASE 05",
    title: "INTEGRATION AND TESTING",
    subtitle: "Sensor Functional Checks & Prototype Demonstration",
    image: "/images/app-alerts-screenshot.jpg",
    bulletPoints: [
      "Testing individual sensor functionality and signal responsiveness on the test bench.",
      "Testing hardware connections and verifying voltage stability across power buses.",
      "Observing sensor readings under simulated waste accumulation and blockage scenarios.",
      "Demonstrating the project prototype to peers and faculty evaluators."
    ],
    narrative: "We validated the prototype by simulating varied waste levels and checking distance-to-percentage calculations. We blocked the IR sensor to observe instant chute blockage warnings and evaluated threshold notifications. The successful bench tests demonstrated that our integrated system operates cohesively as envisioned."
  }
];

export const journeyClosingQuote = "Every innovation begins with identifying a problem. Our journey reflects how creativity, technology and teamwork can transform a community challenge into a smart solution.";
