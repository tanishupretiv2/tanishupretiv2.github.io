const APPLE_GRADING_STUDY = {
  description: 'Detecting visible apple defects with computer vision and on-device inference.',
  context: 'Electrical Engineering Capstone · UBC Okanagan · JA Orchards',
  intro: 'For our capstone with JA Orchards, our six-person team connected a camera and an infrared sensor to a Raspberry Pi that graded apples locally. We reached 96% accuracy on stationary apples under controlled conditions, with average inference under five seconds and a build cost under CAD $500. The project card is a concept illustration.',
  technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'TensorFlow Lite', 'Raspberry Pi Compute Module 4'],
  skills: ['Computer vision', 'Image preprocessing', 'CNN classification', 'Data augmentation', 'Model evaluation', 'Embedded ML', 'Experimental testing'],
  images: [
    {
      src: 'assets/projects/apple-grading/preprocessing.jpg', width: 951, height: 467,
      alt: 'Original apple image alongside the image with its bright background removed',
      caption: 'The original image and the same apple after I masked the bright background in OpenCV.',
    },
    {
      src: 'assets/projects/apple-grading/training-curve.png', width: 571, height: 447,
      alt: 'Training and validation accuracy over 18 epochs',
      caption: 'Across 18 epochs, training accuracy approached 100% while validation accuracy levelled off above 90%.',
    },
    {
      src: 'assets/projects/apple-grading/confusion-matrix.png', width: 504, height: 472,
      alt: 'Confusion matrix with 30 correctly classified bad apples, one bad apple predicted good, three good apples predicted bad and 34 correctly classified good apples',
      caption: 'In a separate image-level evaluation, the classifier correctly graded 64 of 68 images (94.1%).',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I helped collect and label grocery-store apple images, prepared the images for training and masked the backgrounds. I worked on developing, debugging and evaluating the convolutional neural network (CNN) and tested it under controlled lighting. I also assessed project risks and documented the design.',
      ],
    },
    {
      heading: 'Why the initial dataset failed',
      image: 0, fullWidth: true,
      paragraphs: [
        'Our first model overfit the public Kaggle images and struggled with apples photographed in our setup. We needed training examples that looked like what the device would see.',
        'We photographed grocery-store apples against a white background under consistent lighting. After masking the background, we resized each image to 64 × 64 pixels and normalized the pixel values. We rotated, shifted and flipped training images to vary the position of the fruit.',
      ],
    },
    {
      heading: 'Training the classifier',
      image: 1, fullWidth: true,
      paragraphs: [
        'We trained the model to make one decision per image. Visible bruises, cuts, punctures or rot put an apple in the defective class. Our TensorFlow network used two convolutional layers, pooling, a dense layer and a sigmoid output. I tracked the gap between training and validation accuracy to see where additional training stopped helping on unseen images.',
      ],
    },
    {
      heading: 'From model to physical prototype',
      paragraphs: [
        'We converted the classifier to TensorFlow Lite and integrated it with a Raspberry Pi Compute Module 4, camera and infrared break-beam sensor. An apple breaking the beam triggered the camera. The Pi ran inference locally and displayed the grade on a two-line LCD.',
      ],
    },
    {
      heading: 'Testing the system',
      image: 2, fullWidth: true,
      paragraphs: [
        'The prototype exceeded our 80% accuracy target and met our timing goal under controlled lighting. We tested stationary apples, so these results describe that setup.',
        'I looked at the image-level errors separately. The classifier passed one defective apple and rejected three good ones. Those mistakes have different costs for an orchard.',
      ],
      after: 'We did not test on a commercial line. Moving fruit and changing light remain open questions. A single RGB view also misses defects inside the fruit or on the side facing away from the camera.',
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'I came to treat the camera position and lighting as part of the classifier. Collecting examples under the conditions the Pi would actually encounter gave me a more useful way to judge the model than training accuracy alone.',
      ],
    },
  ],
  links: [],
};
