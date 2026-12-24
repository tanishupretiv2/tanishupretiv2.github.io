const CMOS_ADDER_STUDY = {
  description: 'Designing a hierarchical 3-bit arithmetic circuit in 130 nm CMOS.',
  context: 'ENGR 466 · VLSI Design Team Project · UBC Okanagan',
  collaborator: 'Amaryn Mahal and Najeem Shaik',
  intro: 'A full adder is a small building block, but repeating it across a digital circuit introduces questions about transistor sizing, electrical connectivity and the time it takes for a carry to propagate. In this course project, we designed a gate-level adder in 130 nm CMOS using Cadence Virtuoso and assembled three stages into a larger arithmetic block.',
  technologies: ['Cadence Virtuoso', '130 nm CMOS', 'Digital logic'],
  skills: ['Transistor-level schematic design', 'Combinational logic', 'Hierarchical circuit design', 'Ripple-carry architecture', 'Power estimation', 'Circuit debugging'],
  images: [
    {
      src: 'assets/projects/cmos-adder/thumbnail.png', width: 1320, height: 1058,
      alt: 'Original Cadence schematic with three interconnected full-adder blocks and voltage sources',
      caption: 'Three-stage adder schematic from the original ENGR 466 project report. This is a schematic, not a fabricated layout.',
    },
    {
      src: 'assets/projects/cmos-adder/logic-sketch.png', width: 1442, height: 751,
      alt: 'Hand-drawn logic gate sketch with three inputs and sum and carry paths',
      caption: 'Original gate-level design sketch. It documents the attempted implementation, not a verified truth table.',
    },
    {
      src: 'assets/projects/cmos-adder/xor-schematic.png', width: 1266, height: 1006,
      alt: 'Cadence transistor-level XOR schematic',
      caption: 'One of the foundational gate schematics used to assemble the arithmetic circuit.',
    },
    {
      src: 'assets/projects/cmos-adder/single-bit-schematic.png', width: 985, height: 1034,
      alt: 'Cadence schematic of the single-bit full-adder block',
      caption: 'The single-bit full-adder schematic developed before assembling the three-stage circuit.',
    },
  ],
  sections: [
    {
      heading: 'From Boolean logic to transistors',
      paragraphs: [
        'The intended single-bit full adder accepts two operand bits and a carry-in. The sum is the XOR of all three inputs, while the carry-out should be high when at least two inputs are high.',
        'Our team started by sketching the gate-level circuit and creating inverter, NAND, NOR and XOR building blocks in Cadence. The aim was to translate the intended logic into a transistor-level implementation rather than treat each gate as an abstract black box.',
      ],
      image: 1,
    },
    {
      heading: 'Building a reusable arithmetic block',
      paragraphs: [
        'The transistor-level gates were assembled into a single-bit adder schematic. We then reused that block across three stages, connecting the carry output from each stage to the next stage. This modular structure follows the ripple-carry principle: the upper stages depend on carry information from the lower stages.',
        'The design exercise made the relationship between circuit hierarchy and propagation delay concrete. Increasing the number of stages increases the length of the carry path that must settle before the output can be trusted.',
      ],
      image: 2,
      supplement: {
        label: 'Single-bit circuit',
        image: 3,
        text: 'The gate-level building blocks were integrated into a reusable single-bit schematic before building the wider circuit.',
      },
    },
    {
      heading: 'My Contributions',
      paragraphs: [
        'I worked across the entire circuit design process, from transistor-level logic gates and transistor sizing to the single-bit full adder and three-stage ripple-carry integration in Cadence Virtuoso.',
        'My responsibilities also included power and propagation delay calculations, simulation setup, connection debugging, physical layout work, LVS checks and technical documentation.',
      ],
    },
    {
      heading: 'Power estimation and verification limits',
      paragraphs: [
        'The report recorded an average supply current of 7.5 nA at a 1 V supply, corresponding to an estimated power of 7.5 nW. We also worked through a hand calculation of delay. These were preliminary estimates, not validated timing, power or process-corner benchmarks.',
        'Persistent connection errors prevented us from completing the final simulation before submission. The intended sum and carry behaviour therefore remained unverified. The project did not establish successful full-circuit transient, corner or physical-layout verification.',
      ],
    },
    {
      heading: 'What I took away',
      paragraphs: [
        'The distinction between a schematic that has been assembled and a circuit that has been verified was the most important lesson. A design should be checked against its expected truth table before its delay or power figures are used to make performance claims.',
        'A logical symbol can hide a lot of physical detail. Working through the individual gates and their interconnections gave me experience with circuit hierarchy, schematic debugging and the need to verify the complete signal path.',
      ],
    },
  ],
  links: [],
};
