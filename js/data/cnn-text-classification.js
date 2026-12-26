const CNN_TEXT_CLASSIFICATION_STUDY = {
  description: 'Classifying subjective and objective sentences with GloVe embeddings and convolutional neural networks.',
  context: 'Applied machine learning · University of Toronto',
  intro: 'A movie review and a plot summary can use almost the same vocabulary, but one expresses an opinion while the other describes events. I explored whether a neural network could learn that difference from sentence structure rather than treating every word independently. The project began with an average-embedding classifier and progressed to a CNN with trainable word embeddings.',
  technologies: ['Python', 'PyTorch', 'GloVe', 'NumPy', 'Matplotlib', 'CNNs', 'Gradio'],
  skills: ['Natural language processing', 'Text classification', 'Embedding fine-tuning', 'Hyperparameter tuning', 'Model evaluation', 'Feature interpretation'],
  hideLeadImage: false,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/cnn-text-classification/thumbnail.png', width: 1600, height: 800,
      alt: 'Gradio sentence classifier comparing a subjective baseline prediction with an objective CNN prediction',
      caption: 'The Gradio interface, recreated to replay the original predictions. Here the baseline and CNN disagree on a plot description.',
    },
    {
      src: 'assets/projects/cnn-text-classification/baseline-training.png', width: 2000, height: 800,
      alt: 'Original loss and accuracy curves for the average-embedding baseline during 50 training epochs',
      caption: 'Training and validation curves from my original average-embedding baseline experiment.',
    },
    {
      src: 'assets/projects/cnn-text-classification/gradio-subjective.png', width: 1600, height: 800,
      alt: 'Gradio interface showing both models classifying a movie review as subjective',
      caption: 'A clear opinion produces the same classification from both models. The recreated interface displays the recorded probabilities.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked with the sentence-classification pipeline, ran baseline and CNN training experiments, and compared four convolutional configurations with different kernel sizes, filter counts, dropout and learning rates. I selected a configuration using validation performance, ran a second experiment with trainable embeddings and saved the resulting trained models.',
        'I compared the two models in a Gradio application that accepted a sentence and displayed each classification and its probability of subjectivity. I also examined the words closest to the learned convolutional filters, looking beyond the overall accuracy to understand the kinds of text patterns the classifiers had learned.',
      ],
    },
    {
      heading: 'Starting with word embeddings',
      paragraphs: [
        'The Subjectivity dataset contains 10,000 movie-review and plot-summary examples labeled as subjective or objective. The experiments used separate training, validation and test sets, with GloVe vectors representing each word as 100 numerical features.',
        'The baseline averages a sentence’s word embeddings before applying a binary classifier. That preserves an overall representation of the words, but discards their order. It provides a useful comparison for a model that explicitly recognizes neighboring words.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Learning local patterns with convolution',
      paragraphs: [
        'The CNN applies two convolutional branches to the sequence of embeddings. The selected configuration uses 32 filters spanning three words and another 32 spanning five words. Each branch applies ReLU and max pooling over the sentence, then the pooled features are concatenated, passed through dropout and fed to a binary output layer.',
        'The selected frozen-embedding setup uses a learning rate of 0.001, batch size of 64, dropout of 0.3 and a 15-epoch training budget. The experiments use binary cross-entropy with logits and Adam. A separate 50-example diagnostic run reached 100% training accuracy, checking that the CNN could fit a small dataset before evaluating generalization.',
      ],
    },
    {
      heading: 'Fine-tuning the embeddings',
      paragraphs: [
        'In the frozen experiment, the pretrained GloVe vectors remain unchanged while the convolutional and classification layers learn. I repeated the selected configuration with the embeddings trainable, so backpropagation could also adapt the representation of individual words to the subjectivity task.',
        'The best fine-tuned checkpoint was selected at epoch 5 using validation loss. Its validation accuracy was 92.31%, compared with 90.06% for the selected frozen model.',
      ],
    },
    {
      heading: 'Results',
      sequence: {
        label: 'Test accuracy by embedding strategy',
        columns: 4,
        values: [
          ['Dataset examples', '10,000'],
          ['Frozen', '91.30%'],
          ['Fine-tuned', '92.60%'],
          ['Accuracy gain', '+1.30 pp'],
        ],
      },
      paragraphs: [
        'The frozen-embedding CNN achieved 91.30% on the held-out test set. Training with unfrozen embeddings raised the test accuracy to 92.60%, an improvement of 1.30 percentage points. The evaluation did not reuse the small diagnostic dataset as a test set.',
        'On individual sentences, the average-embedding baseline and CNN agreed on the clear opinions and plot descriptions in my four-example test. They disagreed on the sentence about characters following their ordinary daily routines: the CNN classified it as objective, while the baseline classified it as subjective.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Inspecting the learned filters',
      paragraphs: [
        'To investigate what the CNN had learned, I compared each vector in the 64 trained convolutional kernels with the word embeddings using cosine similarity. I recorded the five nearest vocabulary words at each position.',
        'Several filters contained words associated with reviews, film terminology and evaluative language. The nearest words offer a useful qualitative view of the learned parameters, but they do not explain any individual prediction by themselves.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'This project helped me understand the difference between using pretrained embeddings as fixed features and adapting them to a particular task. It also made the value of local word order more tangible than an average representation alone.',
        'I learned to look at the validation behavior while choosing a configuration and reserve held-out test performance for the final comparison. The word-level filter inspection and example predictions gave me a way to examine the models beyond a single accuracy value.',
      ],
    },
  ],
  links: [],
};
