// Updated from the October 2026 résumés. Delirium Monitor retains evidence from the earlier résumé.
export const profile = {
  name: 'Howard Ding',
  email: 'x6ding@uwaterloo.ca',
  github: 'https://github.com/Hsiaowo',
  linkedin: 'https://linkedin.com/in/HowardDing',
  university: 'University of Waterloo',
  degree: 'Bachelor of Applied Science in Electrical Engineering, Co-op',
  educationDates: 'September 2025 – April 2030 (expected)',
  termAverage: '90.18% (Spring 2026)',
  academicStanding: 'Excellent Standing',
  scholarship: "President’s Scholarship of Distinction",
  availability: 'Available May–August 2027',
};

export const projects = [
  {
    id: 'job-automation', number: '01', title: 'Job Discovery & Resume Automation',
    category: 'SOFTWARE & AUTOMATION', dates: '2026',
    summary: 'An n8n workflow that turns job postings into filtered opportunities, tailored résumé content, and application records.',
    contribution: 'Built a workflow to gather postings, extract requirements, filter opportunities, generate résumé content, and log records using Python, JavaScript, and APIs.',
    detail: 'Tested across more than 200 postings, reducing manual processing from approximately 10 minutes to 1 minute per posting.',
    tags: ['n8n', 'Python', 'JavaScript', 'OpenAI API', 'REST APIs'],
    note: '200+ POSTINGS TESTED',
  },
  {
    id: 'smart-watch', number: '02', title: 'Smart Watch System',
    category: 'EMBEDDED SYSTEMS', dates: 'JAN – APR 2026',
    summary: 'An STM32 wearable combining sensor acquisition, a display, low-power operation, and wireless updates.',
    contribution: 'Developed I2C drivers for motion, temperature, and optical sensors. Integrated sensor acquisition, display control, power management, and BLE OTA updates.',
    detail: 'Validated sensor signals through repeated hardware testing.',
    tags: ['STM32F411', 'FreeRTOS', 'LVGL v8.2', 'I2C'],
    note: 'SENSING → PROCESSING → INTERFACE',
  },
  {
    id: 'pcb-validation', number: '03', title: 'PCB Design & Hardware Validation',
    category: 'HARDWARE DESIGN', dates: 'MAY 2026',
    summary: 'A custom PCB developed from schematic capture through layout and electrical testing.',
    contribution: 'Designed the schematic and PCB in Altium, verified footprints, and completed placement, routing, and design-rule checks.',
    detail: 'Used a power supply, oscilloscope, multimeter, and signal generator to verify signals and find connection issues.',
    tags: ['Altium Designer', 'PCB Layout', 'DRC', 'Electrical Testing'],
    note: 'DESIGN → TEST → VALIDATE',
  },
  {
    id: 'delirium-monitor', number: '04', title: 'Delirium Monitor',
    category: 'CONNECTED DEVICES', dates: 'SEP – DEC 2025',
    summary: 'A student wearable-monitoring project that connects physiological and motion sensors to a cloud-backed interface.',
    contribution: 'Built ESP32-C6 sampling and logging workflows with 50 ms sensor reads and 1-second cloud uploads. Added button-controlled logging and display modes, plus experimental risk analysis using sensor trends and clustering.',
    detail: 'Integrated heart rate, SpO2, acceleration, and temperature readings with Firebase Firestore and a web interface.',
    tags: ['ESP32-C6', 'Firebase', 'JavaScript', 'I2C Sensors'],
    note: '50 MS SENSOR READS / 1 S CLOUD UPLOADS',
  },
];

export const experience = [
  {
    organization: 'FINCAPES — University of Waterloo',
    role: 'IIoT System Assembly and Deployment — Early Warning System',
    dates: 'SEP – DEC 2026 (EXPECTED END)',
    location: 'Jakarta, Indonesia',
    paragraphs: [
      'Support on-site testing of a Raspberry Pi flood-monitoring system with pressure, ultrasonic, water flow, rainfall, and battery voltage sensors. Run Python sensor tests to investigate communication and data-acquisition failures.',
      'Investigate SPI interfaces and cellular-modem routing with Linux diagnostics and logs. Review existing drivers and application code to trace measurements through SQLite, JSON payloads, and HTTP requests.',
    ],
    tags: ['Raspberry Pi', 'Python', 'Linux', 'Sensor Testing', 'SQLite'],
  },
  {
    organization: 'Waterloo Aerial Robotics Group',
    role: 'Embedded Flight Software Team Member',
    dates: 'JAN 2026 – PRESENT',
    location: 'Waterloo, Ontario',
    paragraphs: [
      'Developed STM32 firmware for PWM motor control and hardware interfacing. Built hardware-in-the-loop workflows to validate flight-controller behavior before physical deployment.',
      'Collaborated with three teammates to migrate GPS processing from Raspberry Pi to ESP32. Implemented and tested communication between simulation, firmware, and flight components using Python, UDP, and Linux tools.',
    ],
    tags: ['STM32', 'ESP32', 'Hardware-in-the-Loop', 'Python', 'UDP'],
  },
  {
    organization: 'Christ City Ministries',
    role: 'Website Operations Developer',
    dates: 'JAN – APR 2026',
    location: 'Remote',
    paragraphs: [
      'Gathered and clarified website requirements with two non-technical stakeholders, translating their requests into publishable updates.',
    ],
    tags: ['Website Operations', 'Requirements Gathering', 'Stakeholder Communication'],
  },
];

export const skills = [
  { title: 'Embedded & firmware', items: ['STM32 · ESP32 · Raspberry Pi', 'C/C++ · FreeRTOS · LVGL', 'I2C · SPI · UART · PWM · ADC', 'STM32CubeIDE · PlatformIO'] },
  { title: 'Hardware & validation', items: ['Altium Designer · PCB layout', 'Schematics · Datasheet review', 'Hardware-in-the-Loop · Board bring-up', 'Sensor testing · Circuit analysis'] },
  { title: 'Software & automation', items: ['Python · JavaScript · SQL', 'Linux · Bash · Git / GitHub', 'n8n · OpenAI API · REST APIs', 'SQLite · Firebase Firestore · pandas'] },
];
