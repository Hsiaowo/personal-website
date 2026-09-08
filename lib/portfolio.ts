// Update portfolio content here. Keep factual claims consistent with your current résumé.
export const profile = {
  name: 'Howard Ding',
  email: 'x6ding@uwaterloo.ca',
  github: 'https://github.com/Hsiaowo',
  linkedin: 'https://www.linkedin.com/in/howard-ding123',
  university: 'University of Waterloo',
  degree: 'Bachelor of Electrical Engineering',
  educationDates: 'September 2025 – April 2030 (expected)',
  gpa: '3.7 / 4.0',
};

export const projects = [
  {
    number: '01', title: 'Smart Watch System',
    category: 'EMBEDDED SYSTEMS', dates: 'JAN – APR 2026',
    summary: 'An STM32 wearable that brings sensing, a display, low-power operation, and wireless updates into one device.',
    contribution: 'Developed I2C drivers for motion, temperature, and optical sensors. Integrated sensor acquisition, display control, power management, and BLE OTA updates, then debugged interactions across firmware and hardware.',
    detail: 'Documented driver behavior, test results, and validation steps to make development repeatable.',
    tags: ['STM32F411', 'FreeRTOS', 'LVGL v8.2', 'I2C'],
    note: 'SENSING → PROCESSING → INTERFACE',
  },
  {
    number: '02', title: 'PCB Design & Hardware Validation',
    category: 'HARDWARE DESIGN', dates: 'MAY 2026',
    summary: 'A custom PCB developed from schematic capture and component selection through layout and electrical testing.',
    contribution: 'Designed the schematic and PCB in Altium, verified footprints and datasheets, and completed placement, routing, and design-rule checks. Used a power supply, oscilloscope, multimeter, and signal generator to check signals and isolate connection issues.',
    detail: 'Produced schematic notes, layout references, and test documentation to support validation.',
    tags: ['Altium Designer', 'PCB Layout', 'DRC', 'Electrical Testing'],
    note: 'DESIGN → ASSEMBLE → VALIDATE',
  },
  {
    number: '03', title: 'Delirium Monitor',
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
    organization: 'Waterloo Aerial Robotics Group',
    role: 'Embedded Flight Software Team Member',
    dates: 'JAN 2026 – PRESENT',
    location: 'Waterloo, Ontario',
    paragraphs: [
      'Develop STM32 firmware for PWM motor control and hardware interfacing. Build hardware-in-the-loop testing workflows to validate flight-controller behavior before physical deployment.',
      'Test telemetry and communication using Mission Planner, SITL, UDP, and RFD900 radios. Designed an LDO regulator circuit in Altium and assembled and tested prototype hardware.',
    ],
    tags: ['STM32', 'Hardware-in-the-Loop', 'Telemetry', 'Altium'],
  },
  {
    organization: 'Christ City Ministry',
    role: 'Frontend Web Developer',
    dates: 'JAN – APR 2026',
    location: 'Remote / Woodstock, Ontario',
    paragraphs: [
      'Built and maintained responsive pages in Subsplash CMS using HTML and CSS, with responsibility for layout and publishing quality.',
      'Tracked requests, revisions, QA, and feedback across 7+ public pages. Documented changes and implementation notes for non-technical stakeholders.',
    ],
    tags: ['HTML / CSS', 'Subsplash CMS', 'Responsive Design', 'Documentation'],
  },
];

export const skills = [
  { title: 'Embedded & firmware', items: ['STM32 · ESP32 · Arduino', 'C/C++ · FreeRTOS · LVGL', 'I2C · SPI · UART · PWM · ADC', 'STM32CubeIDE · PlatformIO'] },
  { title: 'Hardware & validation', items: ['Altium Designer · PCB layout', 'Schematics · Datasheet review', 'Board bring-up · Circuit analysis', 'Oscilloscope · Multimeter testing'] },
  { title: 'Software & tools', items: ['Python · MATLAB · Verilog', 'HTML / CSS · JavaScript', 'Firebase Firestore · Git / GitHub', 'Technical documentation'] },
];
