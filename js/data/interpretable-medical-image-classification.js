const INTERPRETABLE_MEDICAL_IMAGE_CLASSIFICATION_STUDY = {
  description: 'Classifying colorectal histology into nine tissue types and visualizing the image regions that influence predictions.',
  context: 'Machine Learning · University of Toronto',
  collaborator: 'Haochang Yang and Cunming Liu',
  intro: 'The hard part of medical image classification is not just getting the label right. I also wanted to see what the network was using to make that decision. In this project, we compared three neural network architectures on small colorectal tissue images and used gradient-based explanations to look inside the convolutional models.',
  technologies: ['Python', 'PyTorch', 'MedMNIST', 'CNNs', 'ResNet-18', 'Grad-CAM', 'Grad-CAM++'],
  skills: ['Medical image classification', 'Transfer learning', 'Model training and evaluation', 'Hyperparameter tuning', 'Explainable AI', 'Computer vision'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/interpretable-medical-image-classification/thumbnail.png', width: 1600, height: 800,
      alt: 'Original PathMNIST mucus tissue patch beside the corresponding Grad-CAM visualization',
      caption: 'The actual tissue patch and Grad-CAM image from our project presentation, enlarged without inventing detail.',
    },
    {
      src: 'assets/projects/interpretable-medical-image-classification/tissue-samples.png', width: 1200, height: 1008,
      alt: 'Nine original PathMNIST sample images showing adipose, background, debris, lymphocytes, mucus, smooth muscle, normal colon mucosa, cancer-associated stroma and colorectal adenocarcinoma epithelium',
      caption: 'Examples of all nine classes from our original dataset visualization. The small patches have been enlarged for viewing.',
    },
    {
      src: 'assets/projects/interpretable-medical-image-classification/resnet-training.png', width: 790, height: 490,
      alt: 'Original training and validation accuracy curves for pretrained ResNet-18 across twelve epochs',
      caption: 'Our original ResNet-18 training and validation curves.',
    },
    {
      src: 'assets/projects/interpretable-medical-image-classification/gradcam-comparison.png', width: 2048, height: 683,
      alt: 'The same mucus tissue image shown alongside Grad-CAM and Grad-CAM++ heatmaps from the project',
      caption: 'Original Grad-CAM and Grad-CAM++ outputs on a mucus tissue patch. Warmer colours indicate relatively stronger class-related activation; the maps are not clinical annotations.',
    },
    {
      src: 'assets/projects/interpretable-medical-image-classification/model-comparison.png', width: 690, height: 490,
      alt: 'Original comparison of train and test accuracy for SimpleCNN and pretrained ResNet-18',
      caption: 'The original comparison plot for the two convolutional architectures, showing training and held-out test performance.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked on the PyTorch classification pipeline, including data loading, preprocessing, model implementation, training, evaluation and checkpointing. I ran experiments with a fully connected network, a custom CNN and pretrained ResNet-18, including tuning the baseline and refining the ResNet training setup.',
        'I also worked on generating Grad-CAM and Grad-CAM++ outputs to inspect which regions of the tissue examples influenced the convolutional models. In the report, I contributed to the introduction and system-design discussion.',
      ],
    },
    {
      heading: 'Learning from small tissue patches',
      paragraphs: [
        'PathMNIST contains nine histopathological tissue classes, including mucus, lymphocytes, normal colon mucosa and colorectal adenocarcinoma epithelium. The original images are only 28 by 28 pixels, so the differences between classes often come down to subtle changes in texture and morphology.',
        'We resized the inputs to 64 by 64 pixels and used three-channel tensors with ImageNet normalization for the pretrained model. I used PyTorch data loaders to feed each model consistently.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'From a simple baseline to transfer learning',
      paragraphs: [
        'The fully connected baseline flattened each image into a vector. It provided a useful starting point, but flattening removes the explicit spatial structure that matters for texture. Our four-block CNN retained the spatial arrangement through convolutions, batch normalization, ReLU and pooling.',
        'Finally, we fine-tuned an ImageNet-pretrained ResNet-18 with a nine-class output layer. We used a smaller learning rate for this model to adapt the pretrained features without making unnecessarily large updates. The original training curves show how quickly the validation accuracy improved.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Looking inside the prediction',
      paragraphs: [
        'Grad-CAM uses gradients of a class score with respect to convolutional feature maps to produce a coarse spatial explanation. Grad-CAM++ changes the weighting of the feature maps to incorporate more detailed class-related gradient information.',
        'I used these methods to examine which areas contributed to the classifier output. In the example below, both visualizations emphasize the left side of the mucus tissue patch. The heatmaps are useful for inspecting model behaviour, but they do not establish that the highlighted region is medically correct.',
      ],
      image: 3,
      fullWidth: true,
    },
    {
      heading: 'Results',
      paragraphs: [
        'The fully connected network achieved 57.45% test accuracy. Our custom CNN increased that to 85.78%, while pretrained ResNet-18 reached 89.89% in the original comparison. That is a 32.44 percentage-point improvement over the fully connected baseline.',
        'The largest improvement came from retaining spatial structure with convolution. Transfer learning provided an additional 4.11 percentage points over our custom CNN. These are held-out PathMNIST benchmark results, not clinical validation.',
      ],
      image: 4,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'Comparing models on the same task helped me see why architecture matters. The fully connected model struggled with local tissue patterns, whereas convolution and pretrained features made those patterns more useful to the classifier.',
        'I also learned that interpretability needs to be evaluated alongside predictive performance. A heatmap offers a way to investigate a prediction, but a visually convincing map is not proof that the model is reasoning correctly. That distinction is especially important in medical imaging.',
      ],
    },
  ],
  links: [],
};
