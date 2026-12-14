export type Category = "AI/ML" | "Full-Stack" | "Data Science" | "Computer Vision" | "Signal Processing";
export type Project = {
  slug: string; name: string; tagline: string; summary?: string; period?: string;
  status?: "Completed" | "Ongoing / experimental" | "Prototype";
  categories: Category[]; featured?: boolean;
  problem: string; solution: string; features: string[]; stack: string[];
  architecture: string[]; implementation: string[]; future?: string[];
  repo: string; demo?: string; note?: string;
  visual: "nutri" | "crime" | "dtmf" | "face" | "tower" | "sky" | "traffic" | "entity" | "video" | "ride";
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    slug: "videomind-ai",
    name: "VideoMind AI",
    tagline: "Multilingual video transcription & search",
    summary: "Turn uploaded videos and supported YouTube captions into timestamped transcripts, subtitles, chapter outlines, and study materials. Search by meaning or ask questions grounded in the transcript.",
    status: "Prototype",
    categories: ["AI/ML", "Full-Stack"],
    problem: "Long videos are hard to search, review, and reuse across languages.",
    solution: "A video workspace that lets users edit, translate, and summarize transcripts, export subtitles, and chat with answers linked to the relevant moments in a video.",
    features: [
      "Multilingual speech recognition for uploaded videos and caption import from supported public YouTube URLs",
      "Timestamped transcript editing and segment-by-segment translation",
      "AI summaries, chapter outlines, study materials, and subtitle export",
      "Semantic search and retrieval-augmented generation (RAG) for answers with timestamped sources",
    ],
    stack: ["React", "TypeScript", "FastAPI", "faster-whisper", "FFmpeg", "Sentence Transformers", "PostgreSQL / pgvector"],
    architecture: ["Video or captions", "Timestamped transcript", "Multilingual embeddings", "Vector retrieval", "Search and grounded answers"],
    implementation: [
      "FastAPI runs transcription in the background using FFmpeg and faster-whisper.",
      "Sentence Transformers embed transcript chunks for retrieval. Docker uses PostgreSQL with pgvector, and local development can use SQLite.",
      "An OpenAI-compatible model endpoint powers translation, summaries, study tools, and chat.",
    ],
    repo: "https://github.com/amanjha7783/Transcript-Ai",
    visual: "video",
    image: { src: "/images/projects/videomind-ai.webp", alt: "VideoMind AI welcome screen showcasing its transcription and video study tools", width: 960, height: 540 },
  },
  {
    slug: "traffic-analytics-dashboard", name: "TrafficOps",
    tagline: "Traffic Intelligence & Intelligent Route Planning System", period: "Sep 2026 – Nov 2026",
    summary: "Monitor live traffic, analyze vehicle trajectories and congestion, and plan routes on the OpenStreetMap road network with machine-learning travel-time forecasts.",
    status: "Completed", categories: ["AI/ML", "Full-Stack", "Computer Vision"], featured: true,
    problem: "Urban transit systems require synchronized video tracking, travel time prediction, and route intelligence to mitigate bottlenecks.",
    solution: "An interactive React and FastAPI dashboard combining live camera monitoring, historical traffic analytics, vehicle trajectories, travel-time prediction, and road-network routing.",
    features: [
      "Real-time vehicle detection and tracking with YOLOv8 and ONNX Runtime",
      "Vehicle trajectory analysis and intersection risk heatmaps",
      "Historical congestion analytics and 24-hour travel-time forecasts using XGBoost",
      "Route planning on OpenStreetMap roads with OSRM",
      "Interactive maps and charts with Leaflet and Recharts",
    ],
    stack: ["React 19", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "YOLOv8 (ONNX)", "XGBoost", "Leaflet", "OSRM", "Recharts"],
    architecture: ["Traffic Camera Feeds", "YOLOv8 ONNX Inference", "FastAPI Analytics Server", "XGBoost Travel Time Predictor & OSRM Engine", "React 19 Interactive Dashboard"],
    implementation: [
      "Runs YOLOv8 inference with ONNX Runtime and records vehicle trajectories and counts.",
      "Forecasts travel time from historical traffic data with an XGBoost model.",
      "Queries OSRM for road geometry, distance, and turn-by-turn instructions.",
    ],
    future: ["Connect multi-camera edge streams via RTSP", "Add live incident detection alerts (accidents, stalled vehicles)", "Integrate with municipal adaptive signal systems"],
    repo: "https://github.com/amanjha7783/Traffic_Analytics_Dashboard", visual: "traffic",
    image: { src: "/images/projects/trafficops.webp", alt: "TrafficOps camera footage with bounding boxes identifying cars, buses, and pedestrians at a junction", width: 960, height: 540 },
  },
  {
    slug: "ridemesh",
    name: "RideMesh",
    tagline: "Live ride booking for passengers and captains",
    summary: "Passengers compare fares in INR, book a bike, auto-rickshaw, or cab, and track their ride. Captains accept nearby requests and manage trips from pickup to drop-off.",
    categories: ["Full-Stack"],
    problem: "Passengers need clear fares and live trip updates, while captains need a way to find and manage nearby rides.",
    solution: "Separate passenger and captain interfaces share a live map and trip status, from booking and pickup verification through drop-off and ride history.",
    features: [
      "Fare comparison in INR across bikes, auto-rickshaws, and cabs",
      "Captain availability and dispatch of nearby ride requests",
      "Four-digit passenger PIN for pickup verification",
      "Live ride tracking with the route, estimated time, remaining distance, and trip duration",
      "Pickup-to-drop-off trip management and ride history for passengers and captains",
    ],
    stack: ["React", "Express", "Socket.IO", "MapLibre GL", "PostgreSQL / PostGIS", "Citus", "Redis"],
    architecture: ["Passenger and captain apps", "Express API", "PostgreSQL, PostGIS and Citus", "Redis dispatch", "Live Socket.IO updates"],
    implementation: [
      "PostGIS handles spatial queries and Citus distributes ride tables.",
      "Redis coordinates dispatch and captain availability, while Socket.IO delivers live trip updates to both interfaces.",
    ],
    repo: "https://github.com/amanjha7783/Ridemesh",
    visual: "ride",
    image: { src: "/images/projects/ridemesh.webp", alt: "RideMesh fleet artwork showing a bike, auto-rickshaw, and cab", width: 576, height: 324 },
  },
  {
    slug: "nutriscan-pro", name: "AI-Powered Food Nutrition & Diet Planner — NutriScan Pro", tagline: "Dietary health prediction & personalized nutrition plans", period: "Mar 2026 – Jun 2026",
    status: "Completed", categories: ["AI/ML", "Full-Stack", "Data Science"], featured: true,
    problem: "Early signs of nutrition-related health risks (malnutrition, obesity, diabetes) often go unnoticed, and students in hostels lack tailored guidance for balanced eating.",
    solution: "An AI-powered dietary health prediction system to assess malnutrition, obesity, and diabetes risk using machine learning, featuring personalized nutrition plans, smart food replacement, hostel-menu integration, and progress tracking.",
    features: [
      "Designed an AI-powered dietary health prediction system to assess malnutrition, obesity, and diabetes risk using machine learning",
      "Built personalized nutrition plans tailored to individual dietary metrics and health goals",
      "Smart food-replacement engine providing viable alternatives based on available ingredients",
      "Hostel-menu integration enabling realistic daily dietary planning",
      "Progress tracking and health analytics visualised with Chart.js"
    ],
    stack: ["Flask", "Scikit-learn", "Chart.js", "Python"],
    architecture: ["Dietary & Health Profile Input", "Flask API Services", "Scikit-learn Risk Models", "Personalized Plan & Food-Replacement Engine", "Chart.js Analytics Dashboard"],
    implementation: [
      "Trained classification models on nutritional health risk indicators using scikit-learn.",
      "Engineered replacement algorithms matching macro- and micronutrients with available hostel meals.",
      "Rendered visual health trends and progress charts interactively with Chart.js."
    ],
    future: ["Integrate wearable fitness tracker APIs", "Deploy public web instance with multi-institution mess support", "Expand clinical nutrition validation datasets"],
    repo: "https://github.com/amanjha7783/NutriScan_pro", visual: "nutri",
    note: "Dietary risk predictions are informational models designed for wellness guidance and do not substitute clinical medical diagnoses.",
  },
  {
    slug: "ai-crime-analytics", name: "AI Crime Analytics Platform", tagline: "Datathon 2026 platform modeled on Karnataka State Police workflows", period: "Jun 2026 – Jul 2026",
    status: "Completed", categories: ["AI/ML", "Full-Stack", "Data Science"], featured: true,
    problem: "Law enforcement operations require rapid synthesis of geographic crime patterns, repeat-offender histories, and interconnected criminal networks.",
    solution: "A full-stack crime analytics platform built for Datathon 2026, modeled on Karnataka State Police workflows using synthetic demo data, with ML modules for crime-hotspot prediction, repeat-offender detection, and criminal-network analysis with explainable-AI feature importance.",
    features: [
      "Built a full-stack crime analytics platform for Datathon 2026, modeled on Karnataka State Police workflows using synthetic demo data",
      "Developed ML modules for crime-hotspot prediction and spatial density analysis",
      "Repeat-offender detection algorithms and criminal-network graph analysis",
      "Explainable-AI feature importance providing transparent insight into risk factors",
      "Interactive GIS mapping and analytics dashboards built with Next.js and PostGIS"
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL/PostGIS", "Docker"],
    architecture: ["Synthetic Public-Safety Dataset", "PostgreSQL + PostGIS Spatial Engine", "FastAPI ML Services & Graph Analytics", "Next.js Geospatial Dashboard", "Docker Containerization"],
    implementation: [
      "Handled geospatial radius queries and hotspot indexing using PostGIS spatial functions.",
      "Served machine learning inference and graph connectivity models via FastAPI REST endpoints.",
      "Visualized feature attributions and risk factors alongside geospatial clusters for explainability."
    ],
    future: ["Incorporate temporal forecasting with LSTM/transformer architectures", "Implement role-based authorization controls (RBAC)", "Add automated report generation for precincts"],
    repo: "https://github.com/amanjha7783/ai-crime-analytics-platform", visual: "crime",
    note: "All demonstrations use synthetic data created for Datathon 2026. Contains no real police records and is not affiliated with or deployed by Karnataka State Police.",
  },
  {
    slug: "dtmf-signal-lab", name: "Dual-Tone Multi-Frequency (DTMF) Signal Lab", tagline: "Keypad tone generation, WAV export & FFT audio decoding", period: "Feb 2026 – Apr 2026",
    status: "Completed", categories: ["Signal Processing", "Full-Stack"], featured: true,
    problem: "Dual-tone telecommunications signals are abstract and challenging to understand without visual and interactive audio analysis.",
    solution: "A full-stack DTMF signal web app (Flask, SQLite) that generates tones from a keypad interface, exports WAV files, and implements FFT-based DTMF decoding on uploaded audio through a REST API with an oscilloscope-style visualizer and searchable history.",
    features: [
      "Built a full-stack DTMF signal web app (Flask, SQLite) that generates tones from a keypad interface and exports WAV files",
      "Implemented FFT-based DTMF decoding on uploaded audio through a REST API",
      "Oscilloscope-style visualizer showing synthesized waveforms and frequency peaks",
      "Searchable history of decoded audio files and timestamps in SQLite",
      "Clean RESTful API architecture for programmatic tone decoding"
    ],
    stack: ["Python", "Flask", "SQLite", "JavaScript", "Signal Processing (FFT)"],
    architecture: ["Keypad Web Interface", "Tone Synthesis Engine", "WAV Audio Exporter", "REST API Audio Upload", "FFT Spectrogram Decoder & SQLite History"],
    implementation: [
      "Generated dual sine waveforms corresponding to standard ITU telephone frequency pairs.",
      "Applied Fast Fourier Transform (FFT) on audio buffers to detect low and high band frequencies.",
      "Logged decoding sessions and waveform metadata in SQLite for instant query retrieval."
    ],
    future: ["Support noisy channel recovery with bandpass filter pre-processing", "Add Goertzel algorithm decoding option", "Enable microsecond-level frequency zoom in visualizer"],
    repo: "https://github.com/amanjha7783/DTMF-Signal-Lab", visual: "dtmf",
  },
  {
    slug: "face-door-lock", name: "Face Recognition Door Lock System", tagline: "Real-time authorized-user detection & secure access control", period: "Feb 2025 – Apr 2025",
    status: "Completed", categories: ["Computer Vision", "AI/ML"], featured: true,
    problem: "Standard mechanical locks and keypad passcodes lack positive identity verification and are susceptible to theft or shoulder-surfing.",
    solution: "An AI-powered face recognition door lock system using Python, OpenCV, Tkinter, and MySQL for real-time authorized-user detection and secure access control.",
    features: [
      "Developed an AI-powered face recognition door lock system using Python, OpenCV, Tkinter, and MySQL",
      "Real-time authorized-user detection and high-speed facial feature matching",
      "Automated electronic door lock trigger and access grant/deny state machine",
      "User profile management and facial database administration with MySQL",
      "Intuitive desktop operator interface built with Tkinter"
    ],
    stack: ["Python", "OpenCV", "Tkinter", "MySQL"],
    architecture: ["Webcam Video Stream", "OpenCV Haar/Cascade Detection & Feature Extraction", "MySQL Authorized User Store", "Tkinter Desktop Application", "Access Control Logic"],
    implementation: [
      "Captured facial training sets and performed recognition using OpenCV algorithms.",
      "Managed user credentials, enrollments, and access timestamps in MySQL.",
      "Provided an interactive desktop application for system administration and live camera monitoring."
    ],
    future: ["Implement anti-spoofing liveness detection (blink & depth check)", "Add cloud sync for multi-door access control", "Migrate GUI to a modern web-based control panel"],
    repo: "https://github.com/amanjha7783/face_Recognisation_system", visual: "face",
    note: "Developed as an academic applied AI engineering project for access control testing.",
  },
  {
    slug: "towersense", name: "TowerSense Dashboard", tagline: "Network and device diagnostics dashboard", period: "Oct 2024 – Dec 2024",
    status: "Completed", categories: ["Full-Stack"],
    problem: "Checking connection quality, location and device state normally needs several separate tools.",
    solution: "A React and TypeScript dashboard that brings network information, speed testing, location, weather and device diagnostics into one view.",
    features: ["Live location tracking with reverse geocoding", "Interactive map (React-Leaflet)", "Network information via browser APIs", "Internet speed test with network grade", "Weather & environment (Open-Meteo)", "Device diagnostics", "CSV and PDF export", "Dark/light mode"],
    stack: ["React", "TypeScript", "Vite", "React-Leaflet", "jsPDF"],
    architecture: ["Browser APIs (location, network, device)", "Custom hooks per data source", "Dashboard components", "Map, gauge and info cards", "CSV / PDF export"],
    implementation: ["Separate hooks for geolocation, network, speed test, weather and device info.", "Deep cell-tower data is restricted by browsers; the app tells users when so."],
    future: ["Add a real measured speed-test backend", "Add tests and a hosted demo"],
    repo: "https://github.com/amanjha7783/TowerSense_DashBoard", visual: "tower",
    note: "Stack taken from the repository README. The speed test is an estimate from public CDN payloads.",
  },
  {
    slug: "skyguard-ai", name: "SkyGuard AI", tagline: "Weather sensor anomaly detection (SIH26073)", period: "2026",
    status: "Ongoing / experimental", categories: ["AI/ML", "Data Science"],
    problem: "Automatic Weather Stations can report spikes, frozen values or communication errors that corrupt data quality.",
    solution: "An exploration of anomaly detection on temperature, pressure and relative humidity readings, for Smart India Hackathon problem statement SIH26073.",
    features: ["Detect abnormal spikes, frozen sensor values and communication-related errors", "Explore Isolation Forest, autoencoders/LSTM, temporal rules and multivariate checks", "Potential data: IMD AWS and NOAA ISD, with controlled synthetic faults for evaluation"],
    stack: ["Python", "Scikit-learn"],
    architecture: ["AWS readings", "Temporal rule checks", "Isolation Forest / autoencoder / LSTM candidates", "Synthetic fault injection for evaluation"],
    implementation: ["Work in progress; approaches are being compared."],
    future: ["Run evaluation on injected faults", "Report measured detection results"],
    repo: "https://github.com/amanjha7783/SkyGaurad_AI", visual: "sky",
    note: "Experimental. No detection results are claimed and it is not an operational monitoring system.",
  },
  {
    slug: "entity-resolution", name: "Business Entity Resolution", tagline: "Amazon ML Challenge 2026 pipeline", period: "2026",
    status: "Prototype", categories: ["AI/ML", "Data Science"],
    problem: "Matching noisy business records across sources.",
    solution: "A pipeline using TF-IDF and dense-embedding blocking, then a LightGBM/XGBoost ensemble with thresholds tuned on F0.5.",
    features: ["TF-IDF + embedding candidate retrieval", "Pairwise similarity features", "LightGBM/XGBoost ensemble", "Threshold tuning on a held-out split"],
    stack: ["Python", "LightGBM", "XGBoost", "Scikit-learn"],
    architecture: ["Preprocess", "Blocking", "Feature extraction", "Ensemble model", "Threshold & match-cap decision"],
    implementation: ["Dataset is not included in the repository."],
    future: ["Publish evaluation results when available"],
    repo: "https://github.com/amanjha7783/Amazon-ML-challenge-2026", visual: "entity",
    note: "No leaderboard result is claimed.",
  },
];
