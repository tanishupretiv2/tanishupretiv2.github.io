const CMOS_ADDER_STUDY = {
  description: 'Designing a hierarchical 3-bit arithmetic circuit in 130 nm CMOS.',
  context: 'ENGR 466 · VLSI Design Team Project · UBC Okanagan',
  collaborator: 'Amaryn Mahal and Najeem Shaik',
  intro: 'We designed a three-bit adder in Cadence Virtuoso using 130 nm CMOS. I wanted to see how the transistor choices inside one gate affected a larger circuit, especially the path a carry takes through three stages.',
  fullWidthLead: true,
  technologies: ['Cadence Virtuoso', '130 nm CMOS', 'Digital logic'],
  skills: ['Transistor-level schematic design', 'Combinational logic', 'Hierarchical circuit design', 'Ripple-carry architecture', 'Power estimation', 'Circuit debugging'],
  images: [
    {
      src: 'assets/projects/cmos-adder/thumbnail.png', width: 1320, height: 1058,
      alt: 'Original Cadence schematic with three interconnected full-adder blocks and voltage sources',
      caption: 'Three interconnected full-adder blocks and their voltage sources in Cadence Virtuoso.',
    },
    {
      src: 'assets/projects/cmos-adder/logic-sketch.png', width: 1442, height: 751,
      alt: 'Hand-drawn logic gate sketch with three inputs and sum and carry paths',
      caption: 'Our gate-level sketch traces the three inputs through the sum and carry paths.',
    },
    {
      src: 'assets/projects/cmos-adder/xor-schematic.png', width: 1266, height: 1006,
      alt: 'Cadence transistor-level XOR schematic',
      caption: 'Transistor-level implementation of the XOR gate used in the sum path.',
    },
    {
      src: 'assets/projects/cmos-adder/single-bit-schematic.png', width: 985, height: 1034,
      alt: 'Cadence schematic of the single-bit full-adder block',
      caption: 'The single-bit full-adder schematic developed before assembling the three-stage circuit.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I designed and sized the transistor-level gates and used them to build a single-bit full adder. In Cadence Virtuoso, I connected three instances of that cell to form the ripple-carry path. I worked on the physical layout, attempted layout-versus-schematic (LVS) checks and debugged connections. I also estimated power and propagation delay, set up simulations and documented the design.',
      ],
    },
    {
      heading: 'From Boolean logic to transistors',
      image: 1, fullWidth: true,
      paragraphs: [
        'We started with two operand bits and a carry-in. The sum should be high when an odd number of inputs are high. The carry-out should be high when at least two inputs are high.',
      ],
      after: 'We built inverter, NAND, NOR and XOR gates in Cadence. I worked through the transistor connections and sizing behind each symbol before using the gates in the adder.',
      followingImage: 2,
    },
    {
      heading: 'Building a three-bit adder',
      image: 3, fullWidth: true,
      paragraphs: [
        'I combined the gates into a single-bit block and reused it three times. Each carry-out feeds the carry-in of the next stage. In the longest path, a change at the lowest bit can travel through all three stages before the final carry settles.',
      ],
    },
    {
      heading: 'Power estimation and verification',
      paragraphs: [
        'Using an average supply current of 7.5 nA at 1 V, we estimated power at 7.5 nW. I also calculated propagation delay by hand. Both estimates were preliminary. Unresolved connectivity errors prevented us from completing the full-circuit simulation and verifying the design.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'A reusable symbol makes a schematic easier to read, but it can hide a wiring mistake that gets repeated in every stage. I would check each gate’s connections, exercise the single-bit truth table and then trace the carry across the three stages before interpreting timing estimates.',
      ],
    },
  ],
  links: [],
};
