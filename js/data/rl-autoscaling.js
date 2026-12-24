const AUTOSCALING_STUDY = {
  description: 'Learning when to scale real-time inference workloads.',
  context: 'Graduate team research project · University of Toronto',
  team: 'Tanish Upreti, Alex Lehner and Jasmun Banwait',
  intro: 'A video frame had one second to finish processing. On my machine, a new inference worker took more than 15 seconds on average to become ready. By the time demand spiked, it was already too late to start one.',
  overview: 'Could a controller learn when to keep spare capacity? We calibrated a simulator with CPU inference measurements, trained nine reinforcement learning policies and tested them against conventional autoscalers on Ray Serve.',
  technologies: ['Python', 'PyTorch', 'Ray Serve', 'YOLO', 'Deep Q-Networks', 'PPO', 'DDPG'],
  skills: ['Reinforcement learning', 'Distributed inference', 'Autoscaling', 'Performance profiling', 'Simulation', 'Experimental evaluation'],
  images: [
    {
      src: 'assets/projects/rl-autoscaling/throughput-profiling.jpg', width: 1511, height: 917,
      alt: 'Measured throughput by worker count on three CPUs. The M1 Pro curve flattens above six workers.',
      caption: 'CPU inference profiling. On the M1 Pro, doubling the worker count from three to six raised throughput from 32.2 to 48.8 frames per second (FPS).',
    },
    {
      src: 'assets/projects/rl-autoscaling/worker-startup.jpg', width: 1511, height: 917,
      alt: 'Histogram of 135 M1 Pro startup observations ranging from 3.17 to 7.87 seconds.',
      caption: 'Time from a scaling request to worker readiness on the M1 Pro. Even the fastest startup took more than three frame deadlines.',
    },
  ],
  sections: [
    {
      heading: 'The problem with reactive scaling', image: 1,
      paragraphs: [
        'Each CPU worker ran a copy of YOLO11n to detect objects in traffic camera footage. Idle workers consumed resources. Too few workers meant frames waited in the queue, missed their deadlines or were dropped.',
        'Workers shared the same CPU, so throughput grew more slowly as we added workers. With six workers we measured 48.8 FPS on the Apple M1 Pro, 33.77 on the Intel Core i9-14900HX and 37.89 on my AMD Ryzen 9 8940HX.',
        'Workers took 5.44 seconds on average to start on the Mac and 5.19 seconds on the Intel machine. On mine the mean was 15.17 seconds. A controller watching only the current queue would miss that lead time.',
      ],
      experiment: { kind: 'calibration', file: 'assets/projects/rl-autoscaling/calibration-machine.json' },
    },
    {
      heading: 'Building the learning environment',
      paragraphs: [
        'Our workload generator produced 60 five-minute schedules of incoming frames. We used 30 for training, 20 for validation and reserved ten for live testing. Replaying a schedule let us compare controllers facing the same bursts and quiet periods.',
        'The simulator tracked a queue of up to 50 frames, their deadlines, and workers starting up or shutting down. We used the measured capacity at each worker count to determine how quickly the queue could drain.',
        'Once a second the agent observed the queue length, the age of the oldest frame, incoming demand and the counts of ready and starting workers. It could request zero to six workers. The reward credited on-time completions and charged for failed frames, allocated worker time and changes in capacity.',
        'We trained seven Deep Q-Network (DQN) variants, PPO and DDPG. We then ran the selected policies on Ray Serve alongside fixed provisioning, a queue threshold, a linear forecast and Ray Serve’s native autoscaler.',
      ],
    },
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked on the interface between the learning environment and the simulator. I represented the state the agent could observe, translated actions into scaling requests and calculated rewards and evaluation metrics. I checked how the simulator accounted for queued frames and completions as workers started and stopped.',
        'I implemented and evaluated vanilla DQN, n-step DQN, Dueling DQN and Dueling n-step DQN. Using several steps of future rewards gave the agent a way to account for the delayed effect of starting a worker.',
        'In an earlier simulator study, I built an analysis pipeline that compared 85 configurations across 1,700 validation runs. I checked each candidate’s weakest workload alongside its total reward. That exposed policies whose strong average masked repeated deadline failures. This analysis preceded the six-worker live tests.',
      ],
    },
    {
      heading: 'Learning when to scale', kicker: 'One workload · Mass drop-off and rebound',
      paragraphs: [
        'When demand falls, releasing workers saves compute. But if the cameras come back online before replacement workers are ready, the queue can fill in seconds. Follow the two capacity lines through the repeated drops in demand.',
      ],
      experiment: { kind: 'trace', file: 'assets/projects/rl-autoscaling/workload-trace.json' },
      after: 'On this workload alone, Dueling DQN cut capacity more deeply and completed 56.1% of frames on time. Quadratic DQN retained more capacity through the rebounds and reached 97.9%.',
    },
    {
      heading: 'Performance versus resource consumption', kicker: 'Live Ray Serve evaluation · 10 held-out workloads',
      paragraphs: [
        'On Computer 1, 3-step DQN and Two-DQN both reached 99.12% on-time completion. Each used almost the entire budget of 1,800 worker-seconds, equivalent to running six workers for all 300 seconds.',
      ],
      experiment: { kind: 'policies', file: 'assets/projects/rl-autoscaling/live-results.json' },
      after: 'Dueling 3-step DQN offered a different trade-off. It completed 97.54% of frames on time compared with 92.82% for Ray Serve’s autoscaler. That gain of 4.72 percentage points came with 9.04% fewer worker-seconds, down from 1,648.4 to 1,499.4 per workload.',
    },
    {
      heading: 'When the hardware changed',
      paragraphs: [
        'We held the worker count at six and sent both machines schedules peaking at 48.8 FPS. The M1 Pro completed 97.22% of frames on time. The Intel machine managed 48.28%. Its six workers had sustained only 33.77 FPS in profiling.',
        'When we recalibrated the Intel workload to peak at 30.76 FPS, the same fixed configuration completed 99.91% on time. We had reduced the demand placed on the machine. The algorithm hadn’t changed.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'I used to start with the reward ranking. Now I would start by replaying the workload where a policy missed the most deadlines. Watching capacity fall just before demand returned explained a failure that a five-minute average hid.',
        'I would also profile throughput and startup again before moving a policy to another CPU. A decision to release a worker depends on how much capacity that worker contributes and how long it takes to get it back. Those measurements determine whether the saved worker time is worth the risk to the next burst of frames.',
      ],
    },
  ],
  links: [{
    name: 'rl-inference-autoscaling',
    href: 'https://github.com/alexlehner3868/rl-inference-autoscaling',
    description: 'Workload generator, simulator, learning agents, CPU profiling tools and live Ray Serve experiments.',
    github: true,
  }],
};
