const OCR_BASED_SUDOKU_SOLVER_STUDY = {
  description: 'Recognizing Sudoku digits from images and solving the puzzle through recursive constraint search.',
  context: 'Computer vision and algorithms',
  intro: 'Typing a Sudoku puzzle into a solver is almost as tedious as solving it by hand. I wanted to start with the image itself instead. I built a Python notebook that reads the digits from a cropped puzzle, lets me correct recognition mistakes, then searches for a solution that respects the Sudoku rules.',
  technologies: ['Python', 'OpenCV', 'Tesseract OCR', 'pytesseract', 'NumPy', 'Matplotlib'],
  skills: ['Optical character recognition', 'Image preprocessing', 'Grid segmentation', 'Recursive backtracking', 'Constraint satisfaction', 'Input validation'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/ocr-based-sudoku-solver/thumbnail.png', width: 1600, height: 800,
      alt: 'The original Sudoku example reconstructed as a printed grid beside its completed digital solution',
      caption: 'The input puzzle and saved solution from my notebook, redrawn for comparison. The green digits on the right are the values filled by the solver after manual review.',
    },
    {
      src: 'assets/projects/ocr-based-sudoku-solver/cleaned-original.png', width: 634, height: 656,
      alt: 'Original black and white processed puzzle from the notebook showing digit shapes and the three-by-three block boundaries',
      caption: 'The actual image produced by the thresholding and morphological preprocessing stage in my notebook.',
    },
    {
      src: 'assets/projects/ocr-based-sudoku-solver/corrected-grid.png', width: 1060, height: 1060,
      alt: 'The corrected Sudoku grid with six manually updated cells highlighted in amber',
      caption: 'The grid after checking the OCR output. The six highlighted values are the actual corrections recorded by the notebook.',
    },
    {
      src: 'assets/projects/ocr-based-sudoku-solver/solved-grid.png', width: 1060, height: 1060,
      alt: 'The completed valid Sudoku board, with corrected input clues in white and filled cells in green',
      caption: 'The original saved result, redrawn from the notebook output. All 35 retained clues are preserved, and the remaining 46 cells are filled.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I built the image-processing and OCR workflow, split the puzzle into individual cells and added an interactive correction step so the recognized digits could be reviewed before solving. I also integrated a recursive search using candidate positions and Sudoku constraints.',
        'I tested the complete workflow in a Jupyter notebook and retained the processed image, recognized grid, interactive correction history and completed solution.',
      ],
    },
    {
      heading: 'Reading the puzzle',
      paragraphs: [
        'The notebook expects a cropped, square 9×9 puzzle. I converted the image to grayscale, applied inverse binary thresholding and used a 3×3 morphological closing operation to produce a cleaned view of the puzzle.',
        'For recognition, I divided the original image into 81 equal cells, cropped the cell borders by seven pixels to reduce interference from grid lines, and resized the cell images to 100×100 pixels. Each cell was passed to Tesseract in single-character mode with a numeric whitelist; nonnumeric or empty results were mapped to zero.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Checking recognition before solving',
      paragraphs: [
        'OCR is not guaranteed to distinguish every digit from a grid line or blank cell. I added a command-line review step that prints the recognized puzzle and lets the user change individual values using their row and column indices. The program checks coordinate and digit ranges before saving a change.',
        'In my recorded example, the OCR stage produced 29 recognized digits. I made six corrections before passing the grid with 35 retained clues to the solver.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Searching for a valid solution',
      paragraphs: [
        'Instead of simply scanning every empty cell in order, the solver groups candidate positions by digit and row. It records the positions of existing digits and the number of times each digit still needs to be placed, then starts with digits that have fewer remaining placements.',
        'The recursive search tries a candidate location, checks the row, column and 3×3 block constraints, and backtracks when an attempted placement cannot lead to a solution.',
      ],
    },
    {
      heading: 'Results',
      sequence: {
        label: 'Puzzle results',
        values: [
          ['Cells processed', 81],
          ['Retained input clues after review', 35],
          ['Cells solved', 46],
        ],
      },
      paragraphs: [
        'The saved notebook solved the reviewed puzzle, filling the remaining 46 cells. The resulting 81-cell grid preserves every retained clue and contains the digits 1 through 9 exactly once in each row, column and 3×3 block.',
        'This is a documented successful example of the full image-to-solution workflow, rather than a benchmark of OCR accuracy across multiple puzzles.',
      ],
      image: 3,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The most important lesson was that recognizing text and solving a puzzle are two separate problems. A correct search algorithm cannot compensate for an incorrectly recognized fixed clue, so the review step was important to making the pipeline usable.',
        'Working on the search also helped me understand how constraints and the order in which candidates are considered can reduce unnecessary exploration during recursion.',
      ],
    },
  ],
  links: [
    {
      name: 'View source on GitHub',
      github: true,
      href: 'https://github.com/tanishupretiv2/Sudoku-Solver',
      description: 'Explore the original Python notebook, OCR output, correction history and solved puzzle.',
    },
  ],
};
