const APPLE_GRADING_STUDY = {
  description: 'Detecting visible apple defects with computer vision and on-device inference.',
  context: 'Electrical Engineering Capstone · UBC Okanagan · JA Orchards',
  intro: 'An apple can look healthy from one angle and have a bruise on the other. For a small orchard, inspecting every fruit by hand is time-consuming. Our six-person capstone team worked with JA Orchards to build a low-cost prototype that could classify apples by visible surface defects, without relying on cloud processing.',
  technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'TensorFlow Lite', 'Raspberry Pi Compute Module 4'],
  skills: ['Computer vision', 'Image preprocessing', 'CNN classification', 'Data augmentation', 'Model evaluation', 'Embedded ML', 'Experimental testing'],
  images: [
    {
      src: 'assets/projects/apple-grading/preprocessing.jpg', width: 951, height: 467,
      alt: 'Original apple image alongside the image with its bright background removed',
      caption: 'Background masking example from the capstone report.',
    },
    {
      src: 'assets/projects/apple-grading/training-curve.png', width: 571, height: 447,
      alt: 'Training and validation accuracy over 18 epochs',
      caption: 'Original training and validation accuracy curves. Training accuracy approached 100%, while validation accuracy levelled off above 90%.',
    },
    {
      src: 'assets/projects/apple-grading/confusion-matrix.png', width: 504, height: 472,
      alt: 'Confusion matrix with 30 correctly classified bad apples, one bad apple predicted good, three good apples predicted bad and 34 correctly classified good apples',
      caption: 'Final CNN evaluation: 64 of 68 images classified correctly (94.1%). This image-level evaluation is separate from the reported controlled prototype accuracy.',
    },
  ],
  sections: [
    {
      heading: 'The first dataset was not enough',
      paragraphs: [
        'My work focused on the image-classification side of the system. We initially trained with publicly available Kaggle images, but the model overfit and performed poorly when we tried it on actual apples. I helped collect and label grocery-store apple images and tested the model under consistent lighting with a white background.',
        'We used OpenCV to mask bright backgrounds, resized images to 64 × 64 pixels and normalized pixel values. Rotations, shifts, flips and other augmentations introduced variation without requiring a completely new photograph for every possible presentation.',
      ],
      image: 0,
    },
    {
      heading: 'Training for a practical device',
      paragraphs: [
        'We narrowed the task to a binary decision: good or bad, based on visible bruises, punctures, cuts, rot and other significant surface defects. Our final TensorFlow model used two convolutional layers, pooling, a dense layer and a sigmoid output. We trained it for 18 epochs.',
        'I worked on preprocessing, debugging and evaluating the model as we addressed overfitting. The final classifier achieved over 90% image-level validation accuracy. The gap between training and validation performance was an important reminder that fitting the training set was not the same as making the model reliable.',
      ],
      image: 1,
    },
    {
      heading: 'From image classifier to physical prototype',
      paragraphs: [
        'The team converted the trained model to TensorFlow Lite and integrated it with a Raspberry Pi Compute Module 4, camera and infrared break-beam sensor. When an apple interrupted the beam, the camera captured an image and the Pi processed it locally. A two-line LCD displayed the result.',
        'The hardware integration was a team accomplishment. My individual work centred on data preparation, model evaluation, controlled image testing, risk assessment and documenting the design.',
      ],
      steps: ['Detect apple', 'Capture image', 'Mask and resize', 'Run TFLite model', 'Display classification'],
    },
    {
      heading: 'Testing the prototype',
      paragraphs: [
        'The capstone report set an 80% classification accuracy target and a processing requirement of less than five seconds per apple. The final prototype reported 96% accuracy in controlled stationary-apple tests, with average inference time below five seconds. The reported build cost was under $500 CAD.',
        'The separate final CNN confusion matrix recorded 64 correct predictions out of 68 evaluated images. One defective apple was predicted as good, while three good apples were predicted as bad. Those errors matter in a grading system: passing defects and rejecting usable fruit have different consequences.',
      ],
      image: 2,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The most useful change we made was not simply changing the CNN. It was collecting images closer to the conditions in which the system would actually operate. The project taught me to treat data collection, lighting and the physical camera setup as part of the model design.',
        'Our prototype inspected stationary apples under controlled conditions. Moving fruit, different lighting and defects on the hidden side of an apple still need testing. Internal defects were outside the scope of ordinary RGB imaging. Working with a real client made those limitations just as important as the accuracy figure.',
      ],
    },
  ],
  links: [],
};
