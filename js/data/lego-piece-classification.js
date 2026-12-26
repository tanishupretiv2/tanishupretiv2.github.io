const LEGO_PIECE_CLASSIFICATION_STUDY = {
  description: 'Recognizing four LEGO brick shapes using image preprocessing, engineered geometric features and a linear classifier.',
  context: 'ENGR 418 · University of British Columbia',
  intro: 'A rectangular brick and a square brick can look remarkably similar once their images are resized. I worked on a four-class vision problem where the goal was to distinguish LEGO pieces by their shape rather than simply memorizing their appearance. The interesting part was seeing how much a relatively simple classifier could do when given useful image features.',
  technologies: ['Python', 'NumPy', 'scikit-learn', 'Image processing', 'Logistic regression'],
  skills: ['Computer vision', 'Image preprocessing', 'Feature engineering', 'Multiclass classification', 'Model evaluation', 'Confusion matrices'],
  hideLeadImage: false,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/lego-piece-classification/thumbnail.png', width: 1774, height: 887,
      alt: 'Representative 2×4 rectangular, 2×2 square, 2×2 round and 2×1 rectangular LEGO pieces',
      caption: 'The four LEGO piece types targeted by the classifier: 2×4 rectangle, 2×2 square, 2×2 round and 2×1 rectangle.',
    },
    {
      src: 'assets/projects/lego-piece-classification/stage1-test-confusion.png', width: 1200, height: 1008,
      alt: 'Test confusion matrix with 18 correct predictions in each of four classes and no incorrect predictions',
      caption: 'The recorded first-stage test results: 72 correct classifications, with 18 images in each class.',
    },
    {
      src: 'assets/projects/lego-piece-classification/later-test-confusion.png', width: 1200, height: 1008,
      alt: 'Test confusion matrix with 27 correct predictions in each class and zero off-diagonal entries',
      caption: 'Confusion matrix plotted from the later recorded test run: 108 of 108 images classified correctly.',
    },
    {
      src: 'assets/projects/lego-piece-classification/brick-orientations.png', width: 1774, height: 887,
      alt: 'Four LEGO brick shapes in different colors and orientations on a white background',
      caption: 'The same four shapes viewed from above in different orientations. Grayscale preprocessing removes color from the classifier input.',
    },
    {
      src: 'assets/projects/lego-piece-classification/directional-edge-features.png', width: 1024, height: 1024,
      alt: 'Directional edge responses over a grayscale image of a rectangular LEGO brick',
      caption: 'Directional edge responses computed at 64×64 resolution. Cyan represents intensity changes across columns; amber represents changes across rows.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'For the course group project, I worked on the Python image preprocessing and classifier pipeline. I handled the four filename-based class labels, prepared balanced training and testing arrays, and experimented with how pixel values and custom image measurements could represent the objects.',
        'I evaluated the logistic regression model using per-class confusion matrices, checking which piece types were confused rather than relying on an overall accuracy number alone.',
      ],
    },
    {
      heading: 'Starting with pixels',
      paragraphs: [
        'The classes were a 2×4 rectangle, a 2×2 square, a 2×2 round piece and a 2×1 rectangle. The first approach converted images to grayscale, resized them to 64×64 and flattened them into a 4,096-value vector. The filename prefix provided the class label.',
        'The recorded first-stage experiment used 144 training images and a separate set of 72 test images. Logistic regression assigned scores to all four possible classes and selected the most likely class.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Making shape information explicit',
      paragraphs: [
        'I experimented with features describing the image itself: vertical and horizontal edge density, intensity variance of the non-background pixels, and the number of pixels belonging to the piece. The edge measurements capture how the image changes across the object, while the area and intensity measurements provide additional information about its appearance.',
        'In the later recorded configuration, the four measurements were appended to the 4,096 grayscale pixel inputs. I kept the logistic regression classifier so the representation could change without switching to a more complex neural network.',
      ],
      image: 3,
      fullWidth: true,
    },
    {
      heading: 'Looking at directional edges',
      paragraphs: [
        'The difference between neighboring pixels highlights the edges of the brick and its studs. Looking at those responses in both directions makes it easier to see what the edge-density features capture.',
      ],
      image: 4,
    },
    {
      heading: 'Results',
      sequence: {
        label: 'Classification results',
        values: [
          ['Test accuracy', '100% (108/108)'],
          ['Training and testing images', '216'],
          ['Piece classes', '4'],
        ],
      },
      paragraphs: [
        'The first logged test run correctly classified all 72 images. In a later experiment with 108 training and 108 testing images, the classifier correctly identified all 108 test examples, including 27 from each of the four classes. The confusion matrix shows that none of the classes accounted for a disproportionate share of the errors: there were no errors in that run.',
        'These results apply to the supplied course datasets and their recorded splits. They do not imply that the model will classify every LEGO piece or generalize automatically to a different camera, lighting condition or background.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'This project helped me understand why feature representation matters for computer vision. Pixel values preserve detail, but simple geometric and intensity measurements make particular properties of an object explicit. Testing with a confusion matrix also showed me how to evaluate a classifier at a class level instead of treating accuracy as the entire story.',
      ],
    },
  ],
  links: [],
};
