// Featured projects and experience reflect the latest résumé. Earlier projects use the previous portfolio sources.
export const profile = {
  name: 'Howard Ding',
  email: 'x6ding@uwaterloo.ca',
  github: 'https://github.com/Hsiaowo',
  linkedin: 'https://www.linkedin.com/in/howard-ding123',
  university: 'University of Waterloo',
  degree: 'Bachelor of Applied Science in Electrical Engineering, Co-op',
  educationDates: 'Expected April 2030',
  termAverage: '90.18%',
  academicStanding: 'Excellent Standing',
  scholarship: "President’s Scholarship of Distinction",
  coursework: ['Linear Circuits', 'Digital Circuits and Systems', 'Programming', 'Linear Algebra'],
};

export const projects = [
  {
    id: 'fpga-motion',
    title: 'FPGA-Based Robotic Motion Controller',
    category: 'Digital logic',
    dates: '2026',
    summary: 'Designed a Verilog motion controller with two independently controlled axes and 256 addressable positions.',
    contribution: 'Built the RTL around three finite-state machines, bidirectional counters, registers, and comparators. The 50 MHz synchronous design uses clock enables, synchronized inputs, motion sequencing, and fault interlocks.',
    detail: 'Verified state transitions, register operations, position tracking, and fault handling in ModelSim through functional test cases and waveform debugging.',
    tags: ['Verilog', 'Quartus Prime', 'ModelSim'],
  },
  {
    id: 'neural-network',
    title: 'Neural Network Development',
    category: 'Machine learning',
    dates: '2026',
    summary: 'Built feedforward neural networks for supervised classification using NumPy and TensorFlow/Keras.',
    contribution: 'Implemented vectorized forward passes with normalized inputs, matrix multiplication, dense layers, and activation functions.',
    detail: 'Trained models in batches with gradient-based optimization and evaluated them using loss and prediction accuracy.',
    tags: ['Python', 'NumPy', 'TensorFlow', 'Keras'],
  },
  {
    id: 'delirium-monitor',
    title: 'Delirium Monitor',
    category: 'Embedded sensing',
    dates: 'September–December 2025',
    summary: 'Built an ESP32-C6 wearable that captures heart rate, SpO₂, movement, and temperature and displays the readings online.',
    contribution: 'Sampled sensors every 50 ms and uploaded readings once a second. Prototyped a risk score using unsupervised clustering and thresholds for heart rate variability, SpO₂, movement, and temperature.',
    detail: 'Tested sensor stability, missing-data handling, and cloud transmission on more than five hours of self-recorded data.',
    tags: ['ESP32-C6', 'C/C++', 'I²C', 'Firebase'],
  },
  {
    id: 'smart-watch',
    title: 'Smart Watch System',
    category: 'Embedded systems',
    dates: 'January–April 2026',
    summary: 'An STM32 wearable combining sensor acquisition, a display, low-power operation, and wireless updates.',
    contribution: 'Developed I²C drivers for motion, temperature, and optical sensors. Integrated sensor acquisition, display control, power management, and BLE OTA updates.',
    detail: 'Validated sensor signals through repeated hardware testing.',
    tags: ['STM32F411', 'FreeRTOS', 'LVGL v8.2', 'I²C'],
  },
  {
    id: 'pcb-validation',
    title: 'PCB Design & Hardware Validation',
    category: 'Hardware design',
    dates: 'May 2026',
    summary: 'A custom PCB developed from schematic capture through layout and electrical testing.',
    contribution: 'Designed the schematic and PCB in Altium, verified footprints, and completed placement, routing, and design-rule checks.',
    detail: 'Used a power supply, oscilloscope, multimeter, and signal generator to verify signals and find connection issues.',
    tags: ['Altium Designer', 'PCB layout', 'Design rule checks'],
  },
  {
    id: 'job-automation',
    title: 'Job Discovery & Résumé Automation',
    category: 'Software and automation',
    dates: '2026',
    summary: 'An n8n workflow that filters job postings, drafts tailored résumé content, and logs application records.',
    contribution: 'Built the workflow to gather postings, extract requirements, filter opportunities, generate résumé content, and log records using Python, JavaScript, and APIs.',
    detail: 'Tested across more than 200 postings, reducing manual processing from approximately 10 minutes to 1 minute per posting.',
    tags: ['n8n', 'Python', 'JavaScript', 'OpenAI API', 'REST APIs'],
  },
];

export const experience = [
  {
    organization: 'FINCAPES — University of Waterloo',
    role: 'IIoT System Assembly and Deployment — Early Warning System',
    dates: 'September 2026–present',
    location: 'Jakarta, Indonesia',
    paragraphs: [
      'Integrated and field-tested Raspberry Pi environmental monitoring systems, checking sensor interfaces, data acquisition, and network connectivity. Used Linux logs and hardware tests to debug Python sensor drivers, SPI failures, and cellular modem routing.',
      'Traced readings through SQLite storage, JSON serialization, and HTTP transmission to diagnose data flow issues. Designed and fabricated custom mechanical assembly parts using AutoCAD and Ultimaker Cura.',
    ],
    tags: ['Raspberry Pi', 'Python', 'Linux', 'SPI', 'SQLite', 'AutoCAD', 'Ultimaker Cura'],
  },
  {
    organization: 'Waterloo Aerial Robotics Group',
    role: 'Embedded Flight Software Team Member',
    dates: 'January 2026–present',
    location: 'Waterloo, Ontario',
    paragraphs: [
      'Developed a Raspberry Pi and ESP32 hardware-in-the-loop platform to test the ZeroPilot flight controller without full aircraft hardware. Built MATLAB/Simulink models that combined JSBSim flight dynamics with simulated aircraft states, GPS data, and PWM signals.',
      'Replaced QUARC/Simulink runtime functions with Python scripts for UDP, UART bridging, packet serialization, and automated tests. Developed STM32 PWM motor-control firmware and documented setup, testing, and debugging.',
    ],
    tags: ['Hardware-in-the-loop', 'STM32', 'ESP32', 'MATLAB/Simulink', 'JSBSim', 'Python'],
  },
  {
    organization: 'Christ City Ministry',
    role: 'Frontend Web Developer',
    dates: 'January–April 2026',
    location: 'Remote / Woodstock, Ontario',
    paragraphs: [
      'Built and maintained a responsive Subsplash website using HTML, CSS, reusable components, and layouts that adapt to mobile screens.',
    ],
    tags: ['Subsplash CMS', 'HTML/CSS', 'Responsive layouts'],
  },
];

export const skills = [
  { title: 'Firmware and embedded systems', items: ['STM32 · ESP32 · Raspberry Pi', 'C/C++ · FreeRTOS', 'I²C · SPI · UART · PWM'] },
  { title: 'Digital design and validation', items: ['Verilog · RTL · Quartus Prime · ModelSim', 'Altium Designer · PCB layout', 'Hardware-in-the-loop · MATLAB/Simulink'] },
  { title: 'Software and machine learning', items: ['Python · NumPy · TensorFlow · Keras', 'Linux · SQLite · Firebase', 'UDP · JSON · HTTP'] },
];
