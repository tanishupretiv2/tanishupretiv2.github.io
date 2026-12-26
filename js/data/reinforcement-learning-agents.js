const REINFORCEMENT_LEARNING_AGENTS_STUDY = {
  description: 'Training SARSA, Q-learning and deep Q-networks to solve navigation tasks.',
  context: 'Reinforcement Learning · University of Toronto',
  intro: 'I started with a simple problem: getting an agent across a frozen lake without giving it directions. A table of action values was enough for the smaller environment, but I wanted to see how neural networks could learn those values too. I worked through both approaches, trained agents on two grid sizes and built a separate convolutional DQN for visual input.',
  technologies: ['Python', 'PyTorch', 'NumPy', 'Gymnasium', 'Matplotlib', 'SARSA', 'Q-learning', 'DQN'],
  skills: ['Reinforcement learning', 'Temporal-difference learning', 'Deep Q-learning', 'Experience replay', 'Neural network training', 'Exploration strategies', 'Policy evaluation'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/reinforcement-learning-agents/thumbnail.png', width: 1600, height: 800,
      alt: 'An isometric eight-by-eight gridworld showing the 14-move route produced by the original trained DQN',
      caption: 'The 8×8 environment, rendered with the actual greedy route recovered from my saved DQN checkpoint.',
    },
    {
      src: 'assets/projects/reinforcement-learning-agents/dqn-policy-4x4.png', width: 1600, height: 800,
      alt: 'Four-by-four gridworld with the six-move route predicted by the original DQN checkpoint',
      caption: 'The smaller map and the six-move route recovered from my original 4×4 DQN checkpoint.',
    },
    {
      src: 'assets/projects/reinforcement-learning-agents/sarsa-training.png', width: 955, height: 715,
      alt: 'Original SARSA average reward curve over 1,000 training episodes',
      caption: 'My original SARSA training curve.',
    },
    {
      src: 'assets/projects/reinforcement-learning-agents/qlearning-training.png', width: 955, height: 715,
      alt: 'Original Q-learning average reward curve over 1,000 training episodes',
      caption: 'My original Q-learning training curve.',
    },
    {
      src: 'assets/projects/reinforcement-learning-agents/dqn-4x4-reward.png', width: 3403, height: 2721,
      alt: 'Original four-by-four deep Q-learning reward and moving average across 3,000 episodes',
      caption: 'Original 4×4 DQN training reward. The red line is a 100-episode moving average.',
    },
    {
      src: 'assets/projects/reinforcement-learning-agents/dqn-8x8-reward.png', width: 3403, height: 2721,
      alt: 'Original eight-by-eight deep Q-learning reward and moving average across 3,000 episodes',
      caption: 'Original 8×8 DQN training reward. The moving average approaches one toward the end of training.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I implemented SARSA, Q-learning and epsilon-greedy action selection in Python, trained each tabular agent for 1,000 episodes and evaluated their learned policies. I saved the action-value tables and recorded the reward curves to compare the training behavior.',
        'For deep Q-learning, I implemented the PyTorch network, one-hot state encoding, action selection, the replay-based optimization step and the training and evaluation loops within the provided agent framework. I trained and saved separate DQN checkpoints for the 4×4 and 8×8 maps, then compared two epsilon-decay schedules.',
        'I also implemented a convolutional DQN for Atari Pong and connected it to a preprocessed, frame-stacked environment to verify that the network could accept visual observations and select actions.',
      ],
    },
    {
      heading: 'Learning with action-value tables',
      paragraphs: [
        'My initial environment had 16 states and four possible movement actions. Reaching the goal earns a reward, while falling into a hole ends an episode. I used a learning rate of 0.1, a discount factor of 0.9 and an exploration probability of 0.3.',
        'SARSA learns from the next action actually selected by the agent. Q-learning instead estimates the value of the best next action, even if the agent chooses to explore. That difference allowed me to compare on-policy and off-policy control in the same environment.',
      ],
    },
    {
      heading: 'Moving from tables to neural networks',
      paragraphs: [
        'I replaced the table with a multilayer perceptron in PyTorch. The input was a one-hot encoding of the current state, followed by hidden layers with 16 and 8 units and ReLU activations. The network produced four action values.',
        'Using the provided replay buffer, I sampled batches of 32 transitions and optimized the online network with Adam and mean squared Bellman error. A separate target network supplied the next-state values. I used gradient clipping, periodically copied the online weights to the target network and gradually reduced exploration across episodes.',
        'I trained the DQN for 3,000 episodes per map. The larger 8×8 environment increased the state space from 16 to 64 states, making exploration more important.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Working with visual observations',
      paragraphs: [
        'A grid state can be represented by a single integer, whereas Pong presents images. I used Atari preprocessing to obtain 84×84 grayscale frames, stacked four consecutive observations and normalized the pixel values before passing them through three convolutional layers and a fully connected layer.',
        'The network returned three action values, and I ran an episode using greedy action selection to check the complete observation-to-action pipeline. This was an untrained network demonstration, not a trained Pong-playing agent.',
      ],
    },
    {
      heading: 'Results',
      sequence: {
        label: 'FrozenLake evaluation success',
        columns: 4,
        values: [
          ['SARSA · 100 evaluation episodes', '100%'],
          ['Q-learning · 100 evaluation episodes', '100%'],
          ['DQN 4×4 · 10 evaluation episodes · 6 moves', '100%'],
          ['DQN 8×8 · 10 evaluation episodes · 14 moves', '100%'],
        ],
      },
      paragraphs: [
        'Both SARSA and Q-learning reached the goal in all 100 evaluation episodes after training. Q-learning improved earlier in the original tabular experiments and finished with a higher average training reward. Exploration during training explains why the recorded training rewards differ from the final evaluation success rates.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Q-learning training',
      paragraphs: [
        'The corresponding Q-learning curve shows the earlier rise in reward across the same 1,000-episode training budget.',
      ],
      image: 3,
      fullWidth: true,
    },
    {
      heading: 'Deep Q-learning on the 4×4 map',
      paragraphs: [
        'The trained DQN solved all 10 evaluation episodes in six moves each. A separate experiment with a faster epsilon decay of 0.99 accelerated learning on this smaller map compared with the original 0.999 schedule.',
      ],
      image: 4,
      fullWidth: true,
    },
    {
      heading: 'Scaling to the 8×8 map',
      paragraphs: [
        'The 8×8 DQN also solved all 10 evaluation episodes, reaching the goal in 14 moves each. The original 0.999 epsilon decay gave this larger environment more time to explore, and its moving average reward approached one by the end of training.',
        'These results apply to the fixed, deterministic FrozenLake benchmarks. They demonstrate successful policy learning for both maps rather than generalization to unseen environments.',
      ],
      image: 5,
      fullWidth: true,
    },
    {
      heading: 'The learned policy',
      paragraphs: [
        'The route below is reconstructed from the original saved 8×8 DQN weights by selecting the highest-valued action at every state. It reaches the goal without crossing any holes in 14 moves.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The most interesting part of this project was seeing how much the exploration schedule mattered. Reducing epsilon faster worked well for the smaller map, but the 8×8 experiment needed more opportunities to discover successful actions. I learned that an exploration schedule should be chosen with the size of the environment and frequency of rewards in mind.',
        'Moving from SARSA and Q-learning to a DQN also helped me understand how the same action-value concept can be represented using a neural network, and how replay and target networks make neural value-function training practical.',
      ],
    },
  ],
  links: [],
};
