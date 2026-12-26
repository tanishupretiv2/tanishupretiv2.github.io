const AUTONOMOUS_PICAR_STUDY = {
  description: 'Training a vision-based neural network to navigate a physical Raspberry Pi car.',
  context: 'APSC 258 · Applications of Engineering Design · University of British Columbia, Okanagan',
  collaborator: 'Aidan Mendoza, Aleksandar Cridge, Ahmed Alghamdi, Francis Jovez, Logan Boone and Jeffrey Chu',
  intro: 'The idea was to teach a small car to follow a track using what its camera could see. I worked with a group to train a convolutional neural network for the PiCar, then bring the model into a physical system where steering, connectivity and inference speed all mattered. A low training loss alone was not enough if the car could not follow the line.',
  technologies: ['Python', 'Keras', 'CNNs', 'Raspberry Pi', 'Computer vision'],
  skills: ['Neural network tuning', 'Model evaluation', 'Embedded system integration', 'Hardware troubleshooting', 'Autonomous navigation', 'Robotics'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/autonomous-picar/thumbnail.png', width: 1172, height: 657,
      alt: 'PiCar with a front-mounted camera, orange wheels and onboard electronics',
      caption: 'PiCar hardware pictured in our original APSC 258 project presentation.',
    },
    {
      src: 'assets/projects/autonomous-picar/test-track.jpg', width: 1536, height: 2048,
      alt: 'Green tape forming a test course with successive left and right turns on a lab floor',
      caption: 'The green-tape track used to illustrate our testing setup and the geometry of consecutive turns.',
    },
    {
      src: 'assets/projects/autonomous-picar/training-history.png', width: 1280, height: 660,
      alt: 'Training and validation loss across ten recorded CNN training epochs',
      caption: 'One recorded training experiment. Validation loss decreased from 255.46 to 77.17, with its lowest recorded value of 75.07 at epoch 8. This is an experiment from the presentation, not a confirmed final-model benchmark.',
    },
    {
      src: 'assets/projects/autonomous-picar/original-training-log.png', width: 881, height: 432,
      alt: 'Original Keras output showing training and validation loss over ten epochs',
      caption: 'The original training output used to reconstruct the loss curves.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'My main responsibility was getting the software and the physical PiCar to work together. I investigated Wi-Fi connectivity and range, power-related behavior, wheels that were not turning properly, and driver updates. I also worked with Aidan on the model parameter-count problem as our group evaluated network configurations for the car.',
        'This gave me experience on both sides of the system: evaluating a neural network that had to run on limited hardware and troubleshooting the vehicle it was meant to control.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'Teaching the car to follow a track',
      paragraphs: [
        'The model used camera images to guide navigation along a green-tape course. Our group explored convolutional layers for visual feature extraction, pooling to reduce feature-map dimensions, and fully connected layers to produce the driving prediction. We also experimented with dropout and the arrangement of layers to improve generalization.',
        'The goal was to select a model that balanced validation loss, inference time and model size, rather than simply increasing the number of layers. A model that works well in training still needs to make decisions quickly enough to be useful on the vehicle.',
      ],
    },
    {
      heading: 'Moving from training to the real track',
      paragraphs: [
        'Physical testing introduced problems that were not evident during training. Sharp bends and consecutive turns could make the next segment of tape visible before the car had completed the current turn. This gave us a reason to consider track geometry alongside the model settings.',
        'Reliable connectivity and wheel response were equally important. Troubleshooting those issues helped me understand how hardware behavior can affect the quality of autonomous navigation, independently of how well the CNN was trained.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Results',
      paragraphs: [
        'In one of our recorded ten-epoch experiments, validation loss fell from 255.46 in the first epoch to 77.17 in the tenth. The lowest validation loss was 75.07 at epoch eight. The training loss continued to fall even as validation loss fluctuated, which made validation behavior important when evaluating the configuration.',
        'Our project brought together visual navigation, model evaluation and physical PiCar testing. The training results helped inform model selection, while track testing gave us a way to assess how the model behaved outside the training environment.',
      ],
      image: 2,
      fullWidth: true,
      supplement: { label: 'View the original Keras training log', image: 3 },
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The project showed me why deploying machine learning on physical hardware is different from training a model in isolation. The network, the camera input, the available compute and the vehicle all contribute to how the system behaves. Improving one component does not automatically make the complete system reliable.',
        'It was also an early opportunity for me to work with model complexity and validation loss as practical engineering trade-offs. Those ideas have remained relevant in my later machine learning and embedded systems projects.',
      ],
    },
  ],
  links: [],
};
