// Project records and carousel ordering. Keep the illustration indices aligned with PROJECTS.

const PROJECTS = [
  {
    name: 'RootOut',
    caseStudy: ROOTOUT_STUDY,
    thumbnail: 'assets/projects/rootout/thumbnail.png',
    date: 'Oct–Dec 2026',
    tools: 'Python,PowerShell,ETW,PresentMon,OpenAI API',
    metrics: [],
  },
  {
    name: 'Reinforcement Learning for Inference Autoscaling',
    study: [
      [null, 'Starting a replica took 15.17 seconds. For a service handling live frames, that delay makes the timing of a scaling decision just as important as the number of replicas.'],
      ['Scaling inference', 'The project used PyTorch to explore DQN and Dueling DQN policies for Ray Serve. The reward has to balance the cost of keeping spare capacity against the risk of missing frame deadlines while a replica starts.'],
      ['Frame deadlines', 'Frame rates ranged from 11.88 to 37.89 FPS. Across the evaluation, 99.2% of frames arrived on time.'],
    ],
    date: 'Nov–Dec 2026',
    tools: 'PyTorch,DQN,Dueling DQN,Ray Serve',
    metrics: [
      ['Frame rate', '11.88–37.89 FPS'],
      ['Startup', '15.17 s'],
      ['On-time frames', '99.2%'],
    ],
  },
  {
    name: 'Arc (Android Motion Controller)',
    study: [[null, "Arc turns an Android phone into a steering controller. After pairing with a QR code, the player steers by tilting the phone. Testing uses Forza to see how that motion translates to driving in a game."]],
    date: 'Nov 2026–Ongoing',
    tools: 'Android,QR pairing,Forza testing',
    metrics: [],
  },
  {
    name: 'GameGuideLM',
    study: [
      [null, 'GameGuideLM looks up relevant passages from game guides before answering a player’s question. The Python pipeline supplies those passages to Qwen3 so the model can draw on the guide when it writes an answer.'],
      ['Retrieval and generation', 'Retrieving more passages can fill gaps in an answer, but every extra passage adds text for the model to process. The project also explored speculative decoding, where the speed benefit depends on how often the model accepts draft tokens.'],
      ['Evaluation', 'The pass rate rose from 18.4% to 68.4%, and coverage increased from 20.6% to 75.9%.'],
    ],
    date: '2026',
    tools: 'Python,Qwen3,RAG,Speculative Decoding',
    metrics: [
      ['Pass rate', '18.4% → 68.4%'],
      ['Coverage', '20.6% → 75.9%'],
    ],
  },
  {
    name: 'Exact Feature-Level Fairness Attribution with GAMs',
    study: [[null, "How much does each feature contribute to a fairness gap? This project uses the additive structure of generalized additive models, including explainable boosting machines, to calculate individual feature contributions directly. SHAP and LIME provide points of comparison."]],
    date: '2026',
    tools: 'GAMs,EBMs,SHAP,LIME',
    metrics: [],
  },
  {
    name: 'Faultline (unfinished prototype)',
    study: [[null, "Faultline was an early experiment in monitoring running processes with Python and psutil. The work stopped at the prototype stage."]],
    date: 'Aug 2026',
    tools: 'Python,psutil',
    metrics: [],
  },
  {
    name: 'Collaborative Task Management Platform',
    study: [[null, "The shared task board uses WebSockets to keep collaborators up to date as tasks change. A React interface connects to a Node.js and Express backend, with PostgreSQL for storage and Docker for containerization."]],
    date: 'Jan–Apr 2026',
    tools: 'React,Node/Express,PostgreSQL,Docker,WebSockets',
    metrics: [],
  },
  {
    name: 'Reinforcement Learning Agents',
    study: [[null, "FrozenLake provides a common environment for three reinforcement learning agents. Q-learning and SARSA differ in how they use the next action to update a value estimate. DQN uses a neural network to estimate those values."]],
    date: '2026',
    tools: 'Q-Learning,SARSA,DQN,FrozenLake',
    metrics: [],
  },
  {
    name: 'CNN Text Classification',
    study: [[null, "The PyTorch classifier represents words with GloVe embeddings. Convolutional filters then look for patterns across neighboring words. The classification score rose from 91.30% to 92.60%."]],
    date: '2026',
    tools: 'PyTorch,GloVe,CNNs',
    metrics: [['Reported change', '91.30% → 92.60%']],
  },
  {
    name: 'GPT-2 Sentiment Classification',
    study: [[null, "This project used GPT-2 to classify the sentiment of movie review excerpts. The model scored 71.25% on the SST-2 benchmark."]],
    date: '2026',
    tools: 'GPT-2',
    metrics: [['SST-2', '71.25%']],
  },
  {
    name: 'FPGA Design and Architecture Labs',
    study: [
      [null, 'The labs connected hardware design in Verilog and SystemVerilog with the physical problem of routing signals across an FPGA.'],
      ['Routing and timing', 'Using VTR and VPR, the labs explored how routing choices affect area and delay. Wider channels give the router more ways to connect logic blocks, but those extra tracks take up space. A design that meets its timing target can still be expensive in area.'],
    ],
    date: 'Sep–Dec 2025',
    tools: 'VTR/VPR,Verilog,SystemVerilog',
    metrics: [],
  },
  {
    name: 'Automated Apple Quality Grading System',
    study: [[null, "The grading system uses a convolutional neural network to assign a quality grade to an apple from its image. The TensorFlow model achieved 92% classification accuracy."]],
    date: 'Sep 2024–Apr 2025',
    tools: 'TensorFlow,CNNs',
    metrics: [['Accuracy', '92%']],
  },
  {
    name: 'Interpretable Medical Image Classification',
    study: [[null, "The project paired a convolutional image classifier with Grad-CAM to show which regions of a medical image influenced a prediction. Five-fold cross-validation rotated the held-out images across five evaluations."]],
    date: '2025',
    tools: 'CNNs,Grad-CAM,5-fold CV',
    metrics: [],
  },
  {
    name: 'Stock Price Prediction',
    study: [[null, "The stock price prediction model used XGBoost on more than 10,000 records. Each successive tree builds on the earlier predictions to reduce the remaining error."]],
    date: '2025',
    tools: 'XGBoost',
    metrics: [['Records', '10k+']],
  },
  {
    name: 'Semantic Document Retrieval System',
    study: [[null, "The search system represents documents and queries as vectors. FAISS finds nearby document vectors, so a query can retrieve a passage even when the two use different wording."]],
    date: '2025',
    tools: 'FAISS,Embeddings',
    metrics: [],
  },
  {
    name: 'IoT Temperature Monitoring System',
    study: [[null, "The monitoring system sends temperature readings over MQTT to an AWS EC2 instance. The device publishes measurements to a topic that the receiving service subscribes to."]],
    date: 'Mar 2025',
    tools: 'AWS EC2,MQTT',
    metrics: [],
  },
  {
    name: 'Microwave Transmission Line Design',
    study: [[null, "This project took a microwave transmission line from a Cadence design to a fabricated board. The physical layout defines the path the signal follows across the board."]],
    date: '2025',
    tools: 'Cadence,Fabricated board',
    metrics: [],
  },
  {
    name: 'OCR-Based Sudoku Solver',
    study: [[null, "The solver starts with an image of a Sudoku puzzle. OpenCV handles image processing and Tesseract reads the digits, turning the printed clues into inputs for the solver."]],
    date: '2025',
    tools: 'Tesseract,OpenCV',
    metrics: [],
  },
  {
    name: 'Workday Course Data Extractor',
    study: [[null, "A JavaScript userscript runs in Tampermonkey to extract course data directly from Workday pages in the browser."]],
    date: 'Sep 2024',
    tools: 'JavaScript,Tampermonkey',
    metrics: [],
  },
  {
    name: '130 nm CMOS Full Adder Design',
    study: [[null, "The 130 nm full adder was designed in Cadence. Layout-versus-schematic checks verified the circuit connections, while transient simulations examined how the sum and carry outputs changed over time across process corners."]],
    date: '2024',
    tools: 'Cadence,LVS,Transient/corner',
    metrics: [],
  },
  {
    name: 'LEGO Piece Classification',
    study: [[null, "This project used logistic regression to classify LEGO pieces. The model assigns scores to the possible piece types and selects the most likely class."]],
    date: '2024',
    tools: 'Logistic regression',
    metrics: [],
  },
  {
    name: 'Bidirectional Brushless DC Motor',
    study: [[null, "The motor combines a 3D-printed assembly with an H-bridge drive circuit. Switching the direction of current through the winding allows the motor to run in both directions."]],
    date: '2024',
    tools: '3D printing,H-bridge',
    metrics: [],
  },
  {
    name: 'Bluetooth-Controlled Ultrasonic Alarm',
    study: [[null, "The alarm pairs ultrasonic sensing with Bluetooth control. Firmware written in C++ using Energia handles commands over the UART serial connection."]],
    date: '2024',
    tools: 'C++,Energia,UART',
    metrics: [],
  },
  {
    name: 'Autonomous PiCar',
    study: [[null, "The PiCar uses a convolutional neural network to turn camera images into steering decisions. The project pairs a Keras model with a Raspberry Pi on the vehicle."]],
    date: '2023',
    tools: 'Keras,CNNs,Raspberry Pi',
    metrics: [],
  },
];

const FEATURED_PROJECTS = [
  {
    p: PROJECTS[0],
    title: 'RootOut',
    line: ROOTOUT_STUDY.description,
  },
  {
    p: PROJECTS[1],
    title: 'RL Inference Autoscaling',
    line: 'Reinforcement-learning policies that decide when to scale inference.',
  },
  {
    p: PROJECTS[3],
    title: 'GameGuideLM',
    line: 'A game-guide QA model that looks things up before answering.',
  },
  {
    p: PROJECTS[10],
    title: 'FPGA Design & Architecture Labs',
    line: 'Routing and area-delay evaluation with VTR/VPR.',
  },
];

const FEATURED_PROJECT_INDICES = FEATURED_PROJECTS.map(({ p }) => PROJECTS.indexOf(p));

// Shared by the carousel and archive. Each row is one carousel page.
const PROJECT_DISPLAY_ORDER = [
  0, 1, 11, 19,
  2, 6, 3, 10,
  4, 21, 16, 23,
  14, 22, 12, 15,
  7, 17, 8, 9,
  13, 20, 18, 5,
];

const PROJECT_DESCRIPTIONS = [
  ROOTOUT_STUDY.description,
  'RL policies that decide when to scale inference',
  'Steer games by tilting an Android phone',
  'Game-guide QA that retrieves before answering',
  'Exact per-feature fairness attribution',
  'An unfinished process-monitoring prototype',
  'A shared, real-time task board for teams',
  'Q-Learning, SARSA and DQN on FrozenLake',
  'Classifying text with GloVe and PyTorch',
  'Sentiment classification with GPT-2',
  'Routing and area-delay evaluation in VTR/VPR',
  'CNN-based quality grading for apples',
  'CNN predictions explained with Grad-CAM',
  'An XGBoost model on 10k+ records',
  'Search by meaning with FAISS embeddings',
  'Temperature data sent over MQTT to AWS',
  'A transmission line board, designed and fabricated',
  'Reads a puzzle with OCR, then solves it',
  'Pulls course data out of Workday',
  'A 130 nm adder checked with LVS and corners',
  'Sorting LEGO pieces with logistic regression',
  'A 3D-printed motor driven by an H-bridge',
  'An ultrasonic alarm controlled over Bluetooth',
  'A Raspberry Pi car steered by a CNN',
];

const metricText = (p) =>
  p.metrics.length
    ? p.metrics.map((x) => x.join(': ')).join(' · ')
    : p.tools.split(',').join(' · ');
