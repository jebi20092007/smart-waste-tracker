// Demonstration Dashboard Dataset
// NOTICE: All metrics, readings, and geographical locations represent illustrative demo data.

export const demoBins = [
  {
    id: "BIN_001",
    name: "Central Campus Plaza",
    zone: "Zone A - Academic Block",
    fillLevel: 66,
    distanceCm: 24.2,
    binHeightCm: 70,
    status: "NORMAL", // NORMAL, NEARLY_FULL, CRITICAL, OFFLINE
    gasLevelPpm: 240,
    gasStatus: "SAFE",
    blockage: false,
    blockageStatus: "CLEAR",
    batteryLevel: 94,
    coordinates: { lat: 12.9716, lng: 77.5946 },
    address: "Main Academic Quad, North Walkway",
    lastUpdated: "2 mins ago",
    lidStatus: "CLOSED",
    temperatureC: 28.4
  },
  {
    id: "BIN_002",
    name: "Engineering Workshop Corner",
    zone: "Zone B - Mechanical Lab",
    fillLevel: 92,
    distanceCm: 5.6,
    binHeightCm: 70,
    status: "CRITICAL",
    gasLevelPpm: 680,
    gasStatus: "ELEVATED",
    blockage: true,
    blockageStatus: "BLOCKED",
    batteryLevel: 88,
    coordinates: { lat: 12.9729, lng: 77.5932 },
    address: "Workshop Bay 3, Ground Exit",
    lastUpdated: "Just now",
    lidStatus: "OPEN_DISPATCH_ALERT",
    temperatureC: 31.2
  },
  {
    id: "BIN_003",
    name: "Student Cafeteria Entrance",
    zone: "Zone A - Food Court",
    fillLevel: 84,
    distanceCm: 11.2,
    binHeightCm: 70,
    status: "NEARLY_FULL",
    gasLevelPpm: 410,
    gasStatus: "MODERATE",
    blockage: false,
    blockageStatus: "CLEAR",
    batteryLevel: 91,
    coordinates: { lat: 12.9704, lng: 77.5960 },
    address: "Food Court Entrance Porch",
    lastUpdated: "5 mins ago",
    lidStatus: "CLOSED",
    temperatureC: 29.8
  },
  {
    id: "BIN_004",
    name: "Library East Lawn",
    zone: "Zone C - Quiet Area",
    fillLevel: 38,
    distanceCm: 43.4,
    binHeightCm: 70,
    status: "NORMAL",
    gasLevelPpm: 180,
    gasStatus: "SAFE",
    blockage: false,
    blockageStatus: "CLEAR",
    batteryLevel: 96,
    coordinates: { lat: 12.9741, lng: 77.5975 },
    address: "Central Library Garden Pergola",
    lastUpdated: "8 mins ago",
    lidStatus: "CLOSED",
    temperatureC: 27.1
  },
  {
    id: "BIN_005",
    name: "Sports Complex Pavilion",
    zone: "Zone D - Athletics",
    fillLevel: 45,
    distanceCm: 38.5,
    binHeightCm: 70,
    status: "NORMAL",
    gasLevelPpm: 215,
    gasStatus: "SAFE",
    blockage: false,
    blockageStatus: "CLEAR",
    batteryLevel: 82,
    coordinates: { lat: 12.9690, lng: 77.5910 },
    address: "Track & Field Bleacher Entrance",
    lastUpdated: "12 mins ago",
    lidStatus: "CLOSED",
    temperatureC: 30.5
  },
  {
    id: "BIN_006",
    name: "Administrative Gate 1",
    zone: "Zone E - Security Gate",
    fillLevel: 0,
    distanceCm: 0,
    binHeightCm: 70,
    status: "OFFLINE",
    gasLevelPpm: 0,
    gasStatus: "UNKNOWN",
    blockage: false,
    blockageStatus: "UNKNOWN",
    batteryLevel: 0,
    coordinates: { lat: 12.9755, lng: 77.5920 },
    address: "Main Security Gate & Visitor Bay",
    lastUpdated: "4 hrs ago (Maintenance)",
    lidStatus: "STANDBY",
    temperatureC: 26.0
  }
];

export const demoNotifications = [
  {
    id: "NOTIF_01",
    type: "CRITICAL",
    binId: "BIN_002",
    title: "URGENT: Dustbin BIN_002 is FULL (92%)!",
    message: "Ultrasonic sensor measured remaining headroom of 5.6 cm. Immediate collection required.",
    timestamp: "3:04:09 PM",
    read: false
  },
  {
    id: "NOTIF_02",
    type: "WARNING",
    binId: "BIN_003",
    title: "Notice: Dustbin BIN_003 is at 84% capacity",
    message: "Threshold exceeded. Recommended for next scheduled collection cycle.",
    timestamp: "3:03:57 PM",
    read: false
  },
  {
    id: "NOTIF_03",
    type: "BLOCKAGE",
    binId: "BIN_002",
    title: "ALERT: Obstacle / Chute Blockage at BIN_002",
    message: "IR proximity sensor HW-201 triggered continuous obstacle state across chute throat.",
    timestamp: "2:58:12 PM",
    read: true
  },
  {
    id: "NOTIF_04",
    type: "GAS",
    binId: "BIN_002",
    title: "GAS ALERT: Methane buildup detected (680 ppm)",
    message: "MQ-4 gas sensor registered elevated organic breakdown fumes. Ventilation advised.",
    timestamp: "2:45:00 PM",
    read: true
  }
];

export const demoHistoryChart = [
  { time: "08:00 AM", bin1: 22, bin2: 40, bin3: 25 },
  { time: "10:00 AM", bin1: 34, bin2: 58, bin3: 45 },
  { time: "12:00 PM", bin1: 45, bin2: 74, bin3: 65 },
  { time: "02:00 PM", bin1: 58, bin2: 88, bin3: 79 },
  { time: "03:00 PM", bin1: 66, bin2: 92, bin3: 84 },
  { time: "04:00 PM", bin1: 68, bin2: 92, bin3: 86 }
];

export const demoSensorTelemetry = {
  ultrasonic: {
    name: "HC-SR04 Ultrasonic",
    reading: "24.2 cm distance",
    fillPercentage: 66,
    status: "Healthy",
    sampleRate: "1 reading / 10s"
  },
  ir: {
    name: "HW-201 Infrared Sensor",
    reading: "Chute Free (Logic 1)",
    status: "Clear",
    debounce: "300 ms"
  },
  mq4: {
    name: "MQ-4 Methane Sensor",
    reading: "240 ppm (CH4)",
    status: "Normal / Ambient",
    threshold: "500 ppm limit"
  },
  gps: {
    name: "NEO-6M GPS Module",
    coordinates: "12.9716° N, 77.5946° E",
    satellites: "8 satellites locked",
    fixStatus: "3D Fix Active"
  }
};
