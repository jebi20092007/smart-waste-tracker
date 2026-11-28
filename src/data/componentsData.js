// Hardware Components and Bill of Materials (BOM) Data
// Indicative Indian market retail estimates for educational prototyping
export const componentsList = [
  {
    id: 1,
    name: "ESP32 Development Board (30-Pin / Type-C)",
    category: "Microcontroller",
    image: "/images/esp32-breadboard.jpg",
    purpose: "Acts as the central processing unit and IoT gateway, aggregating data from all connected sensors and handling wireless data transmission.",
    workingPrinciple: "Dual-core Xtensa 32-bit LX6 microprocessor operating up to 240 MHz with built-in Wi-Fi (802.11 b/g/n) and Bluetooth v4.2 BR/EDR & BLE.",
    technicalSpecs: [
      "Operating Voltage: 3.3V (5V via USB Type-C)",
      "Clock Speed: up to 240 MHz",
      "SRAM: 520 KB, Flash: 4 MB",
      "Integrated Wi-Fi 2.4 GHz & Bluetooth BLE",
      "ADC Channels: 12-bit SAR ADC with multiple GPIO pins"
    ],
    quantity: 1,
    unitPriceINR: 520,
    totalPriceINR: 520,
    status: "Verified in Prototype"
  },
  {
    id: 2,
    name: "Ultrasonic Distance Sensor (HC-SR04)",
    category: "Fill Level Sensor",
    image: "/images/ultrasonic-sensor.jpg",
    purpose: "Mounts inside or atop the bin lid to measure the distance down to the accumulated waste surface for accurate fill percentage calculation.",
    workingPrinciple: "Emits 40 kHz ultrasound bursts from the transmitter transducer and measures time-of-flight until the reflected echo arrives at the receiver.",
    technicalSpecs: [
      "Operating Voltage: 5V DC",
      "Measurement Range: 2 cm to 400 cm",
      "Accuracy: Up to 3 mm",
      "Trigger Input: 10 µs TTL pulse",
      "Echo Output: Pulse width proportional to distance"
    ],
    quantity: 1,
    unitPriceINR: 110,
    totalPriceINR: 110,
    status: "Verified in Prototype"
  },
  {
    id: 3,
    name: "Infrared (IR) Obstacle / Proximity Sensor (HW-201)",
    category: "Blockage Sensor",
    image: "/images/ir-sensor.jpg",
    purpose: "Monitors bin opening chute and interior throat to instantly detect physical blockages or waste entry jams.",
    workingPrinciple: "Infrared emitting diode emits invisible IR light; when an obstacle appears, reflected light is received by photodiode and parsed via LM393 comparator.",
    technicalSpecs: [
      "Operating Voltage: 3.3V - 5V DC",
      "Detection Distance: 2 cm - 30 cm (adjustable via onboard potentiometer)",
      "Output: Digital output (0 or 1)",
      "Comparator IC: LM393 with dual indicator LEDs"
    ],
    quantity: 1,
    unitPriceINR: 65,
    totalPriceINR: 65,
    status: "Verified in Prototype"
  },
  {
    id: 4,
    name: "u-blox NEO-6M GPS Module with Patch Antenna",
    category: "Location Module",
    image: "/images/gps-module.jpg",
    purpose: "Provides real-time geographical coordinates (latitude and longitude) of community waste bins for fleet mapping and collection route planning.",
    technicalSpecs: [
      "Receiver Type: 50-channel u-blox 6 engine",
      "Update Rate: up to 5 Hz",
      "Antenna: External ceramic patch antenna (MP510_GPS_V02_WWXL)",
      "Interface: UART Serial (9600 baud rate default)",
      "Time-To-First-Fix (TTFF): Cold start 27s, Hot start 1s"
    ],
    workingPrinciple: "Triangulates bin position by processing radio signals broadcast by orbiting GNSS satellites via UART serial NMEA sentences ($GPRMC, $GPGGA).",
    quantity: 1,
    unitPriceINR: 480,
    totalPriceINR: 480,
    status: "Verified in Prototype"
  },
  {
    id: 5,
    name: "MQ-4 Methane / Natural Gas Sensor",
    category: "Gas Detection",
    image: "/images/circuit-wiring-leds.jpg", // featured with wiring circuit
    purpose: "Monitors the concentration of methane (CH4) gas produced by decomposing organic organic waste inside the bin to alert against hazardous build-up.",
    workingPrinciple: "Tin dioxide (SnO2) sensitive layer has lower conductivity in clean air; conductivity rises proportionally as methane gas concentration increases.",
    technicalSpecs: [
      "Detection Gas: Methane (CH4), Natural Gas, CNG",
      "Detection Range: 300 to 10,000 ppm",
      "Heater Voltage: 5.0V ± 0.2V",
      "Output: Dual (Analog voltage proportional to concentration + Digital threshold)"
    ],
    quantity: 1,
    unitPriceINR: 190,
    totalPriceINR: 190,
    status: "Integrated Architecture"
  },
  {
    id: 6,
    name: "Micro Servo Motor (SG90 9g)",
    category: "Actuator",
    image: "/images/circuit-wiring-leds.jpg",
    purpose: "Enables automated opening/closing flap mechanisms or physical lid latching controls triggered by sensor thresholds.",
    workingPrinciple: "Pulse-Width Modulation (PWM) signal sets output horn shaft to specific angular positions between 0° and 180°.",
    technicalSpecs: [
      "Operating Voltage: 4.8V - 6V DC",
      "Operating Speed: 0.12 sec / 60 degrees",
      "Stall Torque: 1.8 kg-cm",
      "Weight: 9 grams with nylon gears"
    ],
    quantity: 1,
    unitPriceINR: 130,
    totalPriceINR: 130,
    status: "Integrated Architecture"
  },
  {
    id: 7,
    name: "LED Indicators (Red, Green & Status LEDs)",
    category: "Visual Signaling",
    image: "/images/circuit-wiring-leds.jpg",
    purpose: "Provides immediate on-chassis visual feedback to community citizens and municipal workers regarding bin status.",
    workingPrinciple: "Semiconductor diodes emit green light when safe (<80% fill) and red light when critical (≥90% fill or hazardous gas detected).",
    technicalSpecs: [
      "Color: High-intensity Red (5mm) and Green (5mm)",
      "Forward Voltage: 1.8V - 2.2V",
      "Current: 20mA (current-limited with 220Ω / 330Ω resistors)"
    ],
    quantity: 4,
    unitPriceINR: 5,
    totalPriceINR: 20,
    status: "Verified in Prototype"
  },
  {
    id: 8,
    name: "Full-size Solderless Breadboard (830 Points)",
    category: "Prototyping Platform",
    image: "/images/esp32-breadboard.jpg",
    purpose: "Provides rapid solderless electrical connectivity and common power distribution rails for the ESP32 and sensor breakout boards.",
    workingPrinciple: "Spring metal clips arranged under an ABS plastic grid allow plug-and-play IC and component insertion without permanent soldering.",
    technicalSpecs: [
      "Tie-points: 630 tie-point terminal strip + 200 tie-point distribution strips",
      "Wire size: 20 - 29 AWG jumper leads",
      "Backing: Adhesive backing foam"
    ],
    quantity: 1,
    unitPriceINR: 120,
    totalPriceINR: 120,
    status: "Verified in Prototype"
  },
  {
    id: 9,
    name: "Premium Multicolored Jumper Wires (M-M, M-F, F-F)",
    category: "Interconnects",
    image: "/images/circuit-wiring-leds.jpg",
    purpose: "Carries power rails, digital trigger/echo pulses, I2C/UART serial signals, and analog sensor voltages between the ESP32 and modules.",
    workingPrinciple: "High-grade copper stranded wire with pre-crimped DuPont terminals ensures low resistance and secure breadboard retention.",
    technicalSpecs: [
      "Length: 20 cm ribbon cables",
      "Configuration: Male-to-Male, Male-to-Female, Female-to-Female",
      "Insulation: Flexible PVC jacket"
    ],
    quantity: 1, // 1 bundle (40 pcs)
    unitPriceINR: 90,
    totalPriceINR: 90,
    status: "Verified in Prototype"
  },
  {
    id: 10,
    name: "5V 2A Regulated Power Supply / USB Cable Setup",
    category: "Power Supply",
    image: "/images/esp32-breadboard.jpg",
    purpose: "Supplies stable, filtered DC electrical power to the ESP32 micro-controller and all 5V/3.3V peripheral sensors.",
    workingPrinciple: "Step-down AC-DC adapter / rechargeable battery pack delivering regulated 5V DC output through a Type-C USB data/power cable.",
    technicalSpecs: [
      "Input Voltage: 100-240V AC or 5V Powerbank",
      "Output: 5V DC ± 5%, 2.0A maximum",
      "Protection: Over-current and short-circuit protection"
    ],
    quantity: 1,
    unitPriceINR: 220,
    totalPriceINR: 220,
    status: "Verified in Prototype"
  }
];

export const bomSummary = {
  totalComponents: 10,
  totalUnits: 14,
  currency: "INR (₹)",
  estimatedTotalCostINR: componentsList.reduce((acc, item) => acc + item.totalPriceINR, 0),
  disclaimer: "All prices listed above are estimated indicative Indian market retail prices in INR compiled for academic prototyping and BOM analysis. They do not represent exact purchase receipts or financial guarantees."
};
