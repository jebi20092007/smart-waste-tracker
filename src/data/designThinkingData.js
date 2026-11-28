// Design Thinking 5-Stage Framework Data

export const designThinkingStages = [
  {
    id: "stage-1",
    stageNumber: "01",
    name: "EMPATHIZE",
    tagline: "Understanding Community Challenges & Environmental Frustrations",
    summary: "Observing real-world struggles with overflowing neighborhood bins, sporadic collection cycles, and foul odors.",
    overview: "In modern communities and college campuses, traditional public waste bins often overflow unnoticed between scheduled collection runs. Citizens face unhygienic sidewalks, foul smells, stray animal scavenging, and health hazards. Sanitation workers face unpredictable collection workloads, visiting half-empty bins while critical bins spill onto public walkways.",
    keyFocusAreas: [
      {
        title: "Community Living Quality",
        description: "Residents and students experience unpleasant surroundings, foul odors, and reduced public hygiene when waste accumulates beyond container volume."
      },
      {
        title: "Sanitation Operational Inefficiency",
        description: "Municipal and campus sweepers lack visibility into which bins genuinely require servicing, leading to wasted vehicle fuel and manual guesswork."
      },
      {
        title: "Public Health Vulnerabilities",
        description: "Prolonged organic waste decomposition breeds harmful bacterial colonies, disease vectors, and combustible methane gas build-up."
      }
    ],
    image: "/images/circuit-wiring-leds.jpg"
  },
  {
    id: "stage-2",
    stageNumber: "02",
    name: "DEFINE",
    tagline: "Framing the Core Challenge: Manual Inefficiency to Automated Vigilance",
    summary: "Formulating a clear problem statement centered around lack of real-time bin status visibility.",
    overview: "Based on our empathy observations, we synthesized the fundamental problem statement for our college Design Thinking project: Traditional scheduled waste management relies entirely on blind manual inspection, leading to delayed collection, reactive cleanups, and preventable environmental decay.",
    problemStatement: "How might we design a cost-effective, decentralized IoT sensory monitoring system that continuously tracks bin fill levels, chute blockages, gas hazards, and fleet coordinates, enabling proactive sanitation dispatching?",
    keyFocusAreas: [
      {
        title: "Absence of Continuous Monitoring",
        description: "Bins remain unmonitored for hours or days between manual rounds, leaving no alert mechanism when capacity spikes rapidly during peak hours."
      },
      {
        title: "Lack of Multi-Modal Hazard Detection",
        description: "Standard containers cannot signal physical chute blockages or dangerous methane gas fumes generated from decomposition."
      },
      {
        title: "Static Fleet Operations",
        description: "Sanitation routes follow rigid timetables rather than dynamic, data-driven necessity, resulting in higher emissions and delayed remediation."
      }
    ],
    image: "/images/esp32-breadboard.jpg"
  },
  {
    id: "stage-3",
    stageNumber: "03",
    name: "IDEATE",
    tagline: "Brainstorming Sensor Modalities & Architectural Blueprints",
    summary: "Exploring multi-sensor configurations, wireless telemetry, and intuitive monitoring dashboards.",
    overview: "During the ideation phase, INNOVATORS CREW brainstormed diverse technological approaches. We evaluated optical versus acoustic distance measurement, gas detection options, satellite geolocation methods, and user interfaces that present actionable insights cleanly.",
    keyFocusAreas: [
      {
        title: "Non-Contact Ultrasonic Ranging",
        description: "Selected HC-SR04 ultrasonic acoustics over optical lasers to reliably gauge irregular, uneven trash surfaces without optical lens soiling."
      },
      {
        title: "Chute Jam Detection via Infrared",
        description: "Incorporated an active HW-201 IR obstacle sensor to detect trash lodged in the entry opening before the main compartment is full."
      },
      {
        title: "Decomposition Gas Sensing",
        description: "Integrated MQ-4 tin dioxide sensor to measure methane (CH4) concentrations before organic decay reaches hazardous combustible limits."
      },
      {
        title: "Decentralized Wi-Fi IoT Gateway",
        description: "Chose the ESP32 microcontroller for its onboard 2.4 GHz Wi-Fi radio, dual-core processing power, low sleep power states, and high GPIO count."
      }
    ],
    image: "/images/ir-sensor.jpg"
  },
  {
    id: "stage-4",
    stageNumber: "04",
    name: "PROTOTYPE",
    tagline: "Assembling the Tangible Hardware Bench & Circuit Prototyping",
    summary: "Translating architectural schematics into physical breadboard circuits and integrated sensor clusters.",
    overview: "In the prototyping stage, we physically assembled the hardware prototype using the ESP32 development board, HC-SR04 ultrasonic sensor, HW-201 IR proximity sensor, MQ-4 methane sensor, u-blox NEO-6M GPS receiver with patch antenna, servo motor, and status indicator LEDs.",
    keyFocusAreas: [
      {
        title: "Breadboard Power Rail Distribution",
        description: "Established regulated 5V and 3.3V power buses to reliably power high-draw sensor transceivers without brownout resets."
      },
      {
        title: "Acoustic Distance Mapping",
        description: "Programmed precise microsecond trigger pulses (10µs) and calibrated time-of-flight echo timings to compute bin headroom distance."
      },
      {
        title: "Local Status LED Indicators",
        description: "Wired red and green status LEDs with current-limiting resistors for immediate on-site visual diagnostics to passersby."
      },
      {
        title: "Web Monitoring Frontend",
        description: "Prototyped a clean, accessible dashboard to visually represent sensor metrics, threshold alerts, and bin fleet health."
      }
    ],
    image: "/images/ultrasonic-sensor.jpg"
  },
  {
    id: "stage-5",
    stageNumber: "05",
    name: "TEST",
    tagline: "Verifying Circuit Functionality, Timings, & Interface Workflows",
    summary: "Subjecting the prototype to bench tests, sensor responsiveness validations, and UI feedback checks.",
    overview: "The testing stage verified that each physical sensor performed accurately and reliably communicated its state. We observed ultrasonic distance readings across varied obstacles, tested IR logic transitions when blocking the chute, and validated that the web dashboard cleanly displayed capacity thresholds and notifications.",
    keyFocusAreas: [
      {
        title: "Ultrasonic Calibration Checks",
        description: "Tested distance calculations from 5 cm up to 60 cm to confirm formula consistency and prevent negative fill percentage results."
      },
      {
        title: "IR Sensitivity Tuning",
        description: "Adjusted the onboard potentiometer on the HW-201 module to ensure reliable detection of discarded cartons and plastic bottles without ambient light interference."
      },
      {
        title: "Threshold Alert Verification",
        description: "Verified that capacity thresholds (>80% Warning, ≥90% Critical) triggered the corresponding warning notifications and red LED indicator signals."
      },
      {
        title: "UI Usability & Responsiveness",
        description: "Reviewed dashboard legibility, status color clarity, and layout adaptability across desktop and mobile screens."
      }
    ],
    image: "/images/app-alerts-screenshot.jpg"
  }
];
