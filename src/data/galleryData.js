// Project Gallery Images Data referencing actual uploaded project photographs

export const galleryCategories = [
  "All",
  "Hardware Prototype",
  "Sensor Connections",
  "Application Interface",
  "Project Testing",
  "Complete Project Setup"
];

export const galleryItems = [
  {
    id: "gal-1",
    title: "HC-SR04 Ultrasonic Distance Sensor Module",
    category: "Hardware Prototype",
    image: "/images/ultrasonic-sensor.jpg",
    description: "Close-up photograph of the 40 kHz HC-SR04 ultrasonic transceiver transducer with Vcc, Trig, Echo, and Gnd wiring pins. Used for non-contact bin fill-level estimation.",
    tags: ["HC-SR04", "Fill Level", "Acoustic Sensor", "Hardware"]
  },
  {
    id: "gal-2",
    title: "ESP32 Wi-Fi & Bluetooth Microcontroller on Breadboard",
    category: "Hardware Prototype",
    image: "/images/esp32-breadboard.jpg",
    description: "ESP32 dual-core 30-pin development board mounted on a solderless breadboard with multi-pin DuPont jumper wires routing to sensory inputs and power buses.",
    tags: ["ESP32", "Microcontroller", "IoT Core", "Breadboard"]
  },
  {
    id: "gal-3",
    title: "HW-201 Infrared (IR) Proximity / Obstacle Sensor",
    category: "Sensor Connections",
    image: "/images/ir-sensor.jpg",
    description: "HW-201 IR obstacle detection sensor showing emitter and receiver diodes, sensitivity tuning potentiometer, and 3-pin interface used for waste chute blockage detection.",
    tags: ["IR Sensor", "HW-201", "Blockage Detection", "Sensors"]
  },
  {
    id: "gal-4",
    title: "u-blox NEO-6M GPS Module & Ceramic Patch Antenna",
    category: "Hardware Prototype",
    image: "/images/gps-module.jpg",
    description: "u-blox NEO-6M GNSS location board paired with its high-sensitivity MP510_GPS_V02_WWXL ceramic patch antenna for geographical coordinates triangulation.",
    tags: ["GPS", "NEO-6M", "Geolocation", "Patch Antenna"]
  },
  {
    id: "gal-5",
    title: "Circuit Breadboard Wiring with Status Indicator LEDs",
    category: "Complete Project Setup",
    image: "/images/circuit-wiring-leds.jpg",
    description: "Complete breadboard prototyping setup demonstrating ESP32 GPIO connections, current-limiting resistors, and red/clear signaling LEDs for local visual alerts.",
    tags: ["Circuit Wiring", "Status LEDs", "Resistors", "Complete Setup"]
  },
  {
    id: "gal-6",
    title: "EcoBin IoT PWA Dashboard Interface - Active Fleet View",
    category: "Application Interface",
    image: "/images/app-dashboard-screenshot.jpg",
    description: "Actual software monitoring screen displaying Active Fleet card for BIN_001 showing 66% fill level, 24.2 cm distance reading, NORMAL status, and Map View link.",
    tags: ["UI Screen", "Fleet View", "BIN_001", "Fill Percentage"]
  },
  {
    id: "gal-7",
    title: "System Notifications & Critical Capacity Alerts View",
    category: "Application Interface",
    image: "/images/app-alerts-screenshot.jpg",
    description: "Application notification feed showing automated threshold alerts: 'URGENT: Dustbin BIN_001 is FULL (92%)!' and 80% capacity warning notices.",
    tags: ["Alerts Screen", "Notifications", "Thresholds", "Urgent Status"]
  },
  {
    id: "gal-8",
    title: "Hardware Bench Integration & Sensor Signal Testing",
    category: "Project Testing",
    image: "/images/circuit-wiring-leds.jpg",
    description: "Benchtop testing phase verifying voltage divider levels, trigger pulse timings, and LED state toggles under varied distance conditions.",
    tags: ["Bench Testing", "Signal Verification", "Voltage Checks", "Integration"]
  },
  {
    id: "gal-9",
    title: "Sensory Harness & Breadboard Wiring Architecture",
    category: "Sensor Connections",
    image: "/images/esp32-breadboard.jpg",
    description: "Detailed wiring overview showcasing GPIO mapping from the ESP32 chip down to peripheral sensor channels and ground buses.",
    tags: ["Wiring Harness", "GPIO Mapping", "DuPont Leads", "Connections"]
  }
];
