const GAMEGUIDELM_STUDY = {
  description: 'Grounding game-guide answers in evidence instead of model memory.',
  context: 'ECE1508 · Deep Generative Models · University of Toronto',
  collaborator: 'Jialun Chen and Maggie Ye',
  intro: 'A farming game can make a simple question surprisingly difficult to answer. What should I plant today? The answer depends on the season, the day and how long the crop takes to grow. I proposed using retrieval so the model could look up those conditions instead of relying on what it remembered. We built GameGuideLM to explore both answer reliability and inference efficiency.',
  technologies: ['Python', 'PyTorch', 'Qwen3-4B', 'SQLite', 'FTS5', 'BM25'],
  skills: ['Retrieval-augmented generation', 'Grounded system design', 'Data cleaning and validation', 'LLM evaluation', 'Transformer architecture', 'Speculative decoding'],
  hideLeadImage: true,
  images: [
    {
      src: 'assets/projects/gameguidelm/architecture.png', width: 1532, height: 604,
      alt: 'GameGuideLM router, structured facts, guide retrieval, grounded Qwen3 prompt, validation and speculative decoding',
      caption: 'The two retrieval paths feed a common Qwen3 generator. The speculative decoder was evaluated separately.',
    },
    {
      src: 'assets/projects/gameguidelm/grounded-quality.png', width: 1280, height: 700,
      alt: 'Pass rate rises from 18.4 to 68.4 percent and required-fact coverage rises from 20.6 to 75.9 percent with retrieval',
      caption: 'Answer quality with and without retrieval on 38 held-out Stardew Valley questions.',
    },
    {
      src: 'assets/projects/gameguidelm/speculative-results.png', width: 1528, height: 632,
      alt: 'Wall-clock speed and draft-target agreement decrease as the Qwen3-0.6B draft proposes more tokens per round',
      caption: 'Draft acceptance and wall-clock speed for block verification. The dashed line marks target-only speed.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I proposed the retrieval-augmented generation approach and contributed to the design of the grounding system. I also worked on cleaning and validating data, discussed model architecture choices with the team, and helped interpret the experimental results.',
        'I prepared the inference and results portions of our presentation and helped review the system and experiments. My primary focus was making answers more reliable and understanding how our design decisions affected the results. Jialun led the inference implementation and draft-model training, while Maggie led the game-data work.',
      ],
    },
    {
      heading: 'Giving the model something to check',
      paragraphs: [
        'For Stardew Valley, we combined 505 structured records from 263 Wiki pages with 100 guide passages. Structured lookup handled questions about crops, fish, recipes and items, while guide retrieval handled broader strategy questions. We stored source and version information so each answer could be traced back to its evidence.',
        'The system retrieves and ranks evidence using SQLite FTS5 and BM25, then selects a compact set of sources for Qwen3-4B. A validator checks citations and numeric claims against the available evidence. It can catch unsupported details, although it cannot prove that every sentence is correct.',
        'The question about what to plant today is a useful example. If the player has not supplied the season or day, the deterministic answer path asks for that information rather than guessing. Try a few examples from the deterministic answer path below, including a Chinese recipe question and cases where the available information is incomplete.',
      ],
      examples: [
        {
          label: 'Crop information',
          question: 'How long does Parsnip take to grow?',
          status: 'Found',
          answer: 'Parsnip grows in Spring in the Valley and takes 4 days to mature and does not regrow. Its base sell price is 35g.',
          source: {
            name: 'Parsnip · Information',
            url: 'https://stardewvalleywiki.com/Parsnip',
            record: 'stardew:crop:parsnip',
            facts: [['Season', 'Spring'], ['Growth', '4 days'], ['Regrowth', 'None'], ['Base sell price', '35g']],
          },
        },
        {
          label: 'Bilingual lookup',
          question: 'Keg怎么制作？',
          status: 'Found',
          answer: '制作 Keg 需要：木材 ×30, 铜锭 ×1, 铁锭 ×1, 橡树树脂 ×1。解锁条件：耕种 8 级。',
          source: {
            name: 'Keg · Crafting',
            url: 'https://stardewvalleywiki.com/Keg',
            record: 'stardew:recipe:keg',
            facts: [['Wood', '30'], ['Copper Bar', '1'], ['Iron Bar', '1'], ['Oak Resin', '1'], ['Unlock', 'Farming level 8']],
          },
        },
        {
          label: 'Incomplete evidence',
          question: 'What is in the remixed River Fish Bundle?',
          status: 'Partial',
          answer: 'The current snapshot can only provide a partial answer and will not present Standard Bundle data as Remixed Bundle data. The curated snapshot has complete Standard Bundle coverage but does not claim complete Remixed Bundle coverage.',
          source: {
            name: 'Bundles · Standard Bundles > Fish Tank',
            url: 'https://stardewvalleywiki.com/Bundles',
            record: 'stardew:bundle:river-fish-bundle',
            facts: [['Mode', 'Standard'], ['Required fish', 'Sunfish, Catfish, Shad, Tiger Trout']],
          },
        },
        {
          label: 'Missing context',
          question: 'What should I plant today?',
          status: 'Needs context',
          answer: 'I need the following player-state fields before I can answer reliably: season, day.',
          missing: ['Season', 'Day'],
        },
        {
          label: 'No evidence',
          question: 'Where can I get Dragon Tractor?',
          status: 'Not found',
          answer: "The local Stardew Valley knowledge base has no usable evidence for 'Dragon Tractor', so I will not guess.",
        },
      ],
      followingImage: 0,
    },
    {
      heading: 'Could a smaller model speed up inference?',
      paragraphs: [
        'Our other research question was whether a smaller draft model could propose several tokens for Qwen3-4B to verify together. The team compared a pretrained Qwen3-0.6B draft with TinyQwenDraft, a custom six-layer, 43.55-million-parameter Transformer trained on target-model continuations.',
        'We separated exact token verification from block verification for performance testing. Matching the target output and saving wall-clock time were two different objectives, so we evaluated them separately.',
      ],
    },
    {
      heading: 'What retrieval changed',
      paragraphs: [
        'We tested the same Qwen3-4B checkpoint on 38 held-out Stardew Valley questions with known reference answers. Adding retrieved evidence increased the pass rate from 18.4% to 68.4% and required-fact coverage from 20.6% to 75.9%. All grounded outputs used valid citations.',
        'The grounded prompts were longer, but the answers were more concise. Mean generation time fell from 6.18 to 3.31 seconds on an NVIDIA A100. These were team results, and the benchmark still requires independent human review.',
      ],
      quality: [
        { label: 'Answer pass rate', baseline: 18.4, grounded: 68.4 },
        { label: 'Required-fact coverage', baseline: 20.6, grounded: 75.9 },
      ],
      supplement: {
        label: 'Original evaluation graph',
        image: 1,
      },
    },
    {
      heading: 'Fewer calls did not mean faster answers',
      paragraphs: [
        'Exact speculative verification matched the target-only greedy token sequence in every tested case. The fastest block configuration with Qwen3-0.6B accepted 56.7% of draft tokens but reached only 0.536 times the target-only speed. The much smaller custom draft reached only 7.86% exact token acceptance.',
        'The experiment showed why a lower target-call count is not enough to claim a speedup. Draft overhead and low acceptance can erase the expected benefit. Neither draft accelerated generation in our tested configuration.',
      ],
      followingImage: 2,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'This project changed how I think about an LLM answer. A fluent response is not particularly useful if one missing season or item prerequisite makes the advice wrong. I learned to evaluate whether the answer actually covers the required facts, not just whether it sounds plausible or includes a citation.',
        'The inference experiments also taught me to distinguish a theoretical optimization from an improvement a user can measure. Even when an algorithm reduces the amount of target-model work, it still needs to justify its own overhead.',
      ],
    },
  ],
  links: [
    {
      name: 'Explore the demo',
      href: 'assets/projects/gameguidelm/stardew-showcase.html',
      description: 'Browse stored bilingual examples, their evidence and responses to missing information.',
    },
    {
      name: 'View source on GitHub',
      href: 'https://github.com/Ez4Allen/GameGuide-LLM',
      description: 'Game-guide retrieval, grounded question answering, speculative decoding and evaluation scripts.',
      github: true,
    },
  ],
};
