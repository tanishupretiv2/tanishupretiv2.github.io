const GPT2_SENTIMENT_CLASSIFICATION_STUDY = {
  description: 'Training GPT-style language models, adapting them for sentiment analysis and exploring token generation.',
  context: 'Applied machine learning · University of Toronto',
  intro: 'A language model is trained to predict the next token, but sentiment analysis asks a different question: whether an entire sentence expresses a positive or negative opinion. I worked with both a small GPT-style model and pretrained GPT-2 to see how that change of objective affects the model. I also looked inside the generation process to understand why GPT-2 sometimes samples a word that is far from its most likely choice.',
  technologies: ['Python', 'PyTorch', 'Hugging Face Transformers', 'minGPT', 'GPT-2', 'SST-2', 'scikit-learn'],
  skills: ['Language modeling', 'Transfer learning', 'Transformer fine-tuning', 'Sentiment analysis', 'Tokenization', 'Autoregressive generation', 'Model evaluation'],
  hideLeadImage: false,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/gpt2-sentiment-classification/thumbnail.png', width: 1600, height: 800,
      alt: 'Interactive GPT-2 generation trace displaying all 30 sampled token probabilities and the alternatives to the selected token',
      caption: 'The recorded GPT-2 generation run in an interactive replay. The highlighted token, “achieve,” was sampled at 6.95%, despite “ensure” having a 54.88% probability.',
    },
    {
      src: 'assets/projects/gpt2-sentiment-classification/training-accuracy.png', width: 563, height: 435,
      alt: 'Original validation accuracy curve from the three-epoch small GPT-style sentiment fine-tuning run',
      caption: 'My original minGPT fine-tuning accuracy plot, rising from 53.75% to 61.67% over three epochs.',
    },
    {
      src: 'assets/projects/gpt2-sentiment-classification/conditional-branches.png', width: 1600, height: 800,
      alt: 'Interactive view of the first three conditional token branches from the recorded GPT-2 experiment',
      caption: 'Exploring a different continuation using the recorded depth-three tree. Each branch has its own next-token distribution.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'Starting from the provided minGPT implementation, I configured and ran language-model training on the larger text corpus, inspected generated text, and adapted the training pipeline to classify SST-2 sentences. I worked with stratified data splits, tokenization, padding, classification loss and validation accuracy for both the custom model and the pretrained Hugging Face model.',
        'For text generation, I experimented with five temperature and top-p combinations, recorded the probabilities of sampled tokens, and explored a branching tree that recomputes the distribution for each possible prefix.',
      ],
    },
    {
      heading: 'Turning a language model into a classifier',
      paragraphs: [
        'I pretrained a small GPT-style model with approximately 2.52 million parameters on next-token prediction. After roughly 5,700 training iterations on the larger corpus, I used the available checkpoint for sentiment classification.',
        'Rather than predicting another token for every position, the fine-tuning setup uses a classification head to produce two sentiment classes. I split the first 1,200 SST-2 training examples into 960 training and 240 validation samples and fine-tuned the model for three epochs using AdamW.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Starting from pretrained GPT-2',
      paragraphs: [
        'I repeated the sentiment task using Hugging Face’s pretrained GPT-2 sequence-classification model. With a batch size of eight and a learning rate of 2e-5, I ran one epoch on the CPU and evaluated the resulting model on the validation split.',
        'The contrast between the two runs was useful: one model started with the smaller language-model experiment, while the other started from a much larger pretrained checkpoint. Both were adapted to produce the same positive or negative sentiment label.',
      ],
    },
    {
      heading: 'Looking inside token generation',
      paragraphs: [
        'I used GPT-2 Medium for a separate generation experiment. In a recorded 30-token continuation, the token “achieve” was selected with a probability of 6.95%, while “ensure” was the most likely candidate at 54.88%. That is a concrete example of how sampling can produce a different sentence than always taking the highest-probability token.',
        'I also recorded the top two candidates recursively for the first three token positions. Each candidate prefix was evaluated separately, so changing the first word could produce an entirely different probability distribution at the next step. The accompanying token explorer replays these original recorded results.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Results',
      sequence: {
        label: 'Sentiment classification · validation accuracy',
        values: [
          ['GPT-2', '71.25%'],
          ['Small GPT', '61.67%'],
          ['Dataset samples', '1,200'],
        ],
      },
      paragraphs: [
        'The small GPT-style classifier achieved 61.67% validation accuracy after three fine-tuning epochs, up from 53.75% at the first epoch. Pretrained GPT-2 correctly classified 171 of 240 validation examples after one epoch, reaching 71.25%. This was 9.58 percentage points above the small model’s final validation accuracy.',
        'The runs had different starting checkpoints, training schedules and model sizes, so these results are an experimental comparison rather than a controlled estimate of the effect of pretraining alone.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'Fine-tuning is more than changing the dataset: the target, output head and way a sentence is represented all need to match the downstream task. I also saw why a short classification run can benefit from an existing language-model checkpoint.',
        'Inspecting individual decoding decisions gave me a better understanding of temperature and nucleus sampling. A word with a relatively low probability can still be selected, and evaluating the next token after an alternative prefix helps explain how two generations can diverge.',
      ],
    },
  ],
  links: [
    {
      name: 'Explore the generation trace',
      href: 'assets/projects/gpt2-sentiment-classification/token-explorer.html',
      description: 'Inspect the recorded token probabilities and conditional branches from the actual GPT-2 run.',
    },
  ],
};
