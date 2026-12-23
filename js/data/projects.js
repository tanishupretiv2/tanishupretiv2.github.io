// Project records and carousel ordering. Keep the illustration indices aligned with PROJECTS.

const PROJECTS = [
  {
    name: 'RootOut',
    date: 'Oct–Dec 2026',
    tools: 'Python,PowerShell,ETW,PresentMon,OpenAI API',
    metrics: [
      ['Timing', '553.7 → 743.0 ms'],
      ['Recovery', '498.5 ms'],
    ],
  },
  {
    name: 'Reinforcement Learning for Inference Autoscaling',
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
    date: 'Nov 2026–Ongoing',
    tools: 'Android,QR pairing,Forza testing',
    metrics: [],
  },
  {
    name: 'GameGuideLM',
    date: '2026',
    tools: 'Python,Qwen3,RAG,Speculative Decoding',
    metrics: [
      ['Pass rate', '18.4% → 68.4%'],
      ['Coverage', '20.6% → 75.9%'],
    ],
  },
  {
    name: 'Exact Feature-Level Fairness Attribution with GAMs',
    date: '2026',
    tools: 'GAMs,EBMs,SHAP,LIME',
    metrics: [],
  },
  {
    name: 'Faultline (unfinished prototype)',
    date: 'Aug 2026',
    tools: 'Python,psutil',
    metrics: [],
  },
  {
    name: 'Collaborative Task Management Platform',
    date: 'Jan–Apr 2026',
    tools: 'React,Node/Express,PostgreSQL,Docker,WebSockets',
    metrics: [],
  },
  {
    name: 'Reinforcement Learning Agents',
    date: '2026',
    tools: 'Q-Learning,SARSA,DQN,FrozenLake',
    metrics: [],
  },
  {
    name: 'CNN Text Classification',
    date: '2026',
    tools: 'PyTorch,GloVe,CNNs',
    metrics: [['Reported change', '91.30% → 92.60%']],
  },
  {
    name: 'GPT-2 Sentiment Classification',
    date: '2026',
    tools: 'GPT-2',
    metrics: [['SST-2', '71.25%']],
  },
  {
    name: 'FPGA Design and Architecture Labs',
    date: 'Sep–Dec 2025',
    tools: 'VTR/VPR,Verilog,SystemVerilog',
    metrics: [],
  },
  {
    name: 'Automated Apple Quality Grading System',
    date: 'Sep 2024–Apr 2025',
    tools: 'TensorFlow,CNNs',
    metrics: [['Accuracy', '92%']],
  },
  {
    name: 'Interpretable Medical Image Classification',
    date: '2025',
    tools: 'CNNs,Grad-CAM,5-fold CV',
    metrics: [],
  },
  {
    name: 'Stock Price Prediction',
    date: '2025',
    tools: 'XGBoost',
    metrics: [['Records', '10k+']],
  },
  {
    name: 'Semantic Document Retrieval System',
    date: '2025',
    tools: 'FAISS,Embeddings',
    metrics: [],
  },
  {
    name: 'IoT Temperature Monitoring System',
    date: 'Mar 2025',
    tools: 'AWS EC2,MQTT',
    metrics: [],
  },
  {
    name: 'Microwave Transmission Line Design',
    date: '2025',
    tools: 'Cadence,Fabricated board',
    metrics: [],
  },
  {
    name: 'OCR-Based Sudoku Solver',
    date: '2025',
    tools: 'Tesseract,OpenCV',
    metrics: [],
  },
  {
    name: 'Workday Course Data Extractor',
    date: 'Sep 2024',
    tools: 'JavaScript,Tampermonkey',
    metrics: [],
  },
  {
    name: '130 nm CMOS Full Adder Design',
    date: '2024',
    tools: 'Cadence,LVS,Transient/corner',
    metrics: [],
  },
  {
    name: 'LEGO Piece Classification',
    date: '2024',
    tools: 'Logistic regression',
    metrics: [],
  },
  {
    name: 'Bidirectional Brushless DC Motor',
    date: '2024',
    tools: '3D printing,H-bridge',
    metrics: [],
  },
  {
    name: 'Bluetooth-Controlled Ultrasonic Alarm',
    date: '2024',
    tools: 'C++,Energia,UART',
    metrics: [],
  },
  {
    name: 'Autonomous PiCar',
    date: '2023',
    tools: 'Keras,CNNs,Raspberry Pi',
    metrics: [],
  },
];

const FEATURED_PROJECTS = [
  {
    p: PROJECTS[0],
    title: 'RootOut',
    line: 'Finds what is fighting your app for CPU on Windows.',
    slot: 'PresentMon frame-time trace',
    bars: [
      ['timing, from', 553.7],
      ['timing, to', 743],
      ['recovery', 498.5],
    ],
    unit: 'ms',
    slots: ['ETW trace view', 'Diagnosis report'],
    shots: [],
    code: 'import pandas as pd\n\ndf = pd.read_csv("frames.csv")\nbase = df.query("phase == \'baseline\'").MsBetweenPresents\nload = df.query("phase == \'contention\'").MsBetweenPresents\n\ndef p99(x):\n    return x.quantile(0.99)\n\nprint(f"p99 {p99(base):.1f} -> {p99(load):.1f} ms")',
    trades: [
      'Longer traces catch rare stalls but take longer to sift.',
      'Tracing adds its own load, which can disturb what you measure.',
    ],
  },
  {
    p: PROJECTS[1],
    title: 'RL Inference Autoscaling',
    line: 'Reinforcement-learning policies that decide when to scale inference.',
    slot: 'Reward curve',
    bars: [
      ['low FPS', 11.88],
      ['high FPS', 37.89],
    ],
    unit: '',
    slots: ['Ray Serve dashboard', 'Policy comparison plot'],
    shots: [],
    code: 'class Dueling(nn.Module):\n    def __init__(self, obs, acts):\n        super().__init__()\n        self.body = nn.Sequential(nn.Linear(obs, 128), nn.ReLU())\n        self.value = nn.Linear(128, 1)\n        self.adv = nn.Linear(128, acts)\n\n    def forward(self, x):\n        h = self.body(x)\n        a = self.adv(h)\n        return self.value(h) + a - a.mean(-1, keepdim=True)',
    trades: [
      'More replicas absorb load but cost resources and startup time.',
      'The reward decides how lateness is weighed against capacity.',
    ],
  },
  {
    p: PROJECTS[3],
    title: 'GameGuideLM',
    line: 'A game-guide QA model that looks things up before answering.',
    slot: 'Answer comparison',
    bars: [
      ['pass before', 18.4],
      ['pass after', 68.4],
      ['coverage before', 20.6],
      ['coverage after', 75.9],
    ],
    unit: '%',
    slots: ['Question and answer sample', 'Retrieved passages'],
    shots: [],
    code: 'def answer(question, index, model, k=5):\n    passages = index.search(question, k)\n    context = "\\n\\n".join(p.text for p in passages)\n    prompt = (\n        "Answer only from the guide.\\n"\n        f"{context}\\n\\nQ: {question}\\nA:"\n    )\n    return model.generate(prompt, max_new_tokens=200)',
    trades: [
      'More retrieved text can cover more facts but slows each answer.',
      'Speculative decoding only pays off when drafts are often accepted.',
    ],
  },
  {
    p: PROJECTS[10],
    title: 'FPGA Design & Architecture Labs',
    line: 'Routing and area-delay evaluation with VTR/VPR.',
    slot: 'VPR placement screenshot',
    bars: null,
    unit: '',
    slots: ['Routing view', 'Simulation waveform'],
    shots: [],
    code: "module line_buffer #(parameter W = 8, DEPTH = 640) (\n  input  logic clk, en,\n  input  logic [W-1:0] din,\n  output logic [W-1:0] dout\n);\n  logic [W-1:0] mem [DEPTH];\n  logic [$clog2(DEPTH)-1:0] p = '0;\n  always_ff @(posedge clk) if (en) begin\n    dout <= mem[p];\n    mem[p] <= din;\n    p <= (p == DEPTH-1) ? '0 : p + 1'b1;\n  end\nendmodule",
    trades: [
      'Wider routing channels relieve congestion and cost area.',
      'Pushing delay down usually costs area.',
    ],
  },
];

const FEATURED_PROJECT_INDICES = [0, 1, 3, 10],
  PROJECT_DISPLAY_ORDER = [
    ...FEATURED_PROJECT_INDICES,
    ...PROJECTS.map((_, i) => i).filter((i) => !FEATURED_PROJECT_INDICES.includes(i)),
  ];

const PROJECT_DESCRIPTIONS = [
  'Finds what is competing for CPU on Windows',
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
