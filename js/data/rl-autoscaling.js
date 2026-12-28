const AUTOSCALING_STUDY = {
  description: 'Learning when to scale real-time inference workloads.',
  context: 'Graduate team research project · University of Toronto',
  collaborator: 'Alex Lehner and Jasmun Banwait',
  intro: 'Starting more workers helps a video service handle a surge in frames, but keeping idle workers running wastes compute. Each frame had a one-second deadline. On my AMD Ryzen 9 8940HX, a new worker took 15.17 seconds on average to start, so we had to anticipate demand.',
  overview: 'We trained nine policies in a simulator calibrated with CPU measurements. Across ten held-out workloads on the M1 Pro, our Dueling 3-step DQN completed 97.54% of frames on time versus 92.82% for Ray Serve’s autoscaler, using 9.04% fewer worker-seconds.',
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
      heading: 'My contributions',
      paragraphs: [
        'I connected the learning environment to the simulator. I defined what the agent could observe, translated its actions into scaling requests and calculated rewards and evaluation metrics. I checked how queued frames and completions were counted as workers started and stopped.',
        'I implemented and evaluated vanilla DQN, n-step DQN, Dueling DQN and Dueling n-step DQN. Looking several steps ahead in the reward calculation helped account for the delay between requesting a worker and gaining capacity.',
        'In an earlier simulator experiment, I built an analysis pipeline to compare 85 configurations across 1,700 validation runs. I compared total reward with each policy’s weakest workload to find failures hidden by the average. These runs were separate from our six-worker live evaluation.',
      ],
    },
    {
      heading: 'Why reactive scaling struggles',
      image: 0, fullWidth: true,
      paragraphs: [
        'Each CPU worker ran YOLO11n on traffic camera frames. A worker left idle cost compute time, but waiting for a queue to form before starting one put the queued frames at risk of missing their deadlines.',
        'Workers shared the CPU, so doubling the worker count didn’t double throughput. At six workers we measured 48.8 FPS on the Apple M1 Pro, 33.77 on the Intel Core i9-14900HX and 37.89 on my AMD machine.',
      ],
      experiment: { kind: 'calibration', file: 'assets/projects/rl-autoscaling/calibration-machine.json' },
      after: 'Startup also varied by machine. The M1 Pro averaged 5.44 seconds and the Intel machine averaged 5.19 seconds. We used the measured delay and capacity curves to model when a scaling decision could affect the queue.',
      followingImage: 1,
    },
    {
      heading: 'Building the learning environment',
      paragraphs: [
        'We generated 60 five-minute demand schedules, using 30 for training, 20 for validation and ten for held-out testing. Each controller faced the same bursts and quiet periods.',
        'Every second the agent observed incoming demand, queue length, the age of the oldest frame and the counts of ready and starting workers. It could request zero to six workers. The queue held up to 50 frames. We rewarded on-time completions and penalized failed frames, worker time and scaling changes.',
        'We trained seven Deep Q-Network variants, PPO and DDPG. On Ray Serve we compared them with six fixed workers, a queue threshold, a linear forecast and Ray Serve’s native autoscaler.',
      ],
    },
    {
      heading: 'Learning when to scale', kicker: 'One workload · Mass drop-off and rebound',
      paragraphs: [
        'Watch what happens when demand falls and then rebounds. Dueling DQN releases more workers. When the cameras come back online, demand overtakes its available capacity.',
      ],
      experiment: { kind: 'trace', file: 'assets/projects/rl-autoscaling/workload-trace.json' },
      after: 'On this workload, Dueling DQN completed 56.1% of frames on time. Quadratic DQN kept more capacity available and reached 97.9%.',
    },
    {
      heading: 'Performance versus compute cost', kicker: 'Live Ray Serve evaluation · 10 held-out workloads',
      paragraphs: [
        'Dueling 3-step DQN gained 4.72 percentage points over Ray Serve on the M1 Pro while reducing average worker-seconds per workload from 1,648.4 to 1,499.4.',
        'Our highest completion rate came from 3-step DQN and Two-DQN. Both reached 99.12% and used nearly all 1,800 worker-seconds available in a five-minute run.',
      ],
      experiment: { kind: 'policies', file: 'assets/projects/rl-autoscaling/live-results.json' },
      after: 'Hardware changed the outcome even with six fixed workers. At 48.8 FPS peak demand, the M1 Pro completed 97.22% of frames on time and the Intel machine completed 48.28%. Reducing peak demand on the Intel machine to 30.76 FPS brought it to 99.91%. The workload changed while the controller stayed the same.',
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'Replaying the worst workload told me more about a policy’s timing than its aggregate reward. I could see exactly when it gave up capacity it would need seconds later. Before transferring a policy to another CPU, I would measure how much throughput each worker adds and how long it takes to replace one.',
      ],
    },
  ],
  links: [{
    name: 'View source on GitHub',
    href: 'https://github.com/alexlehner3868/rl-inference-autoscaling',
    description: 'Workload generator, simulator, learning agents, CPU profiling tools and live Ray Serve experiments.',
    github: true,
  }],
};
