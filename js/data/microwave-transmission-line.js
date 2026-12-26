const MICROWAVE_TRANSMISSION_LINE_STUDY = {
  description: 'Designing a microstrip amplifier from circuit simulation to PCB fabrication.',
  context: 'ENGR 470 · Microwave Engineering · University of British Columbia, Okanagan',
  collaborator: 'Viraj Garg and Zachary Bender',
  intro: 'At microwave frequencies, the geometry of a circuit board becomes part of the circuit itself. In this project, I explored that relationship by contributing to the design of a 2.5 GHz amplifier, translating electrical transmission-line models into a microstrip PCB and comparing the simulated response with the behavior of the fabricated circuit.',
  technologies: ['Cadence AWR Design Environment', 'TXLine', 'Microstrip', 'Gerber', 'S-parameters', 'Smith charts'],
  skills: ['RF circuit design', 'Impedance matching', 'Transmission-line design', 'Microwave amplifier design', 'PCB layout', 'Circuit simulation', 'RF testing'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/microwave-transmission-line/thumbnail.png', width: 1600, height: 800,
      alt: 'Top copper and drill geometry of the final microstrip amplifier PCB',
      caption: 'Top-layer design reconstructed from the original AWR Gerber and drill files. The colors distinguish the copper and board outline; this is a layout render, not a photograph.',
    },
    {
      src: 'assets/projects/microwave-transmission-line/ideal-schematic.png', width: 1087, height: 763,
      alt: 'Original AWR schematic of the amplifier using ideal transmission lines',
      caption: 'The electrical model before conversion to physical microstrip elements.',
    },
    {
      src: 'assets/projects/microwave-transmission-line/microstrip-schematic.png', width: 875, height: 745,
      alt: 'Original AWR microstrip amplifier schematic showing line dimensions and matching networks',
      caption: 'The microstrip implementation, including physical line widths, lengths, junctions and the transistor model.',
    },
    {
      src: 'assets/projects/microwave-transmission-line/awr-layout.png', width: 1154, height: 697,
      alt: 'Original AWR layout of the final two-port amplifier PCB submitted for fabrication',
      caption: 'The original board layout from the final design files, dated March 20, 2025.',
    },
    {
      src: 'assets/projects/microwave-transmission-line/microstrip-response.png', width: 964, height: 665,
      alt: 'Simulated microstrip S-parameters with markers at 2.3 GHz and 2.7 GHz',
      caption: 'Final microstrip simulation: gain (S21) of 19.60 dB at 2.3 GHz and 17.06 dB at 2.7 GHz. Input reflection (S11) is −13.05 dB and −16.18 dB at those frequencies; output reflection (S22) is −14.04 dB and −13.58 dB.',
    },
    {
      src: 'assets/projects/microwave-transmission-line/ideal-response.png', width: 1256, height: 843,
      alt: 'Original ideal transmission-line amplifier S-parameter plot over 1 to 3 GHz',
      caption: 'Simulated response of the ideal transmission-line circuit before translating the design into microstrip geometry.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked on microwave transmission-line simulation, impedance matching, fabrication and comparison of the physical board against the simulated circuit as part of a three-person design team. My individual lab work leading into the project included designing stepped-impedance low-pass filters and single-stub matching networks in AWR, where I used S-parameters and Smith charts to evaluate the effect of changing line impedance and electrical length.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'Matching the amplifier',
      paragraphs: [
        'The amplifier design centered on 2.5 GHz. With a transistor operating at these frequencies, a direct connection to a 50-ohm source and load can reflect a substantial portion of the incident signal. The matching network therefore had to transform the impedance seen at the amplifier terminals while preserving useful forward gain.',
        'The design began with ideal transmission-line sections in Cadence AWR. We used the electrical lengths and characteristic impedances of those sections to shape the input and output matching response, comparing S11 and S22 for reflections and S21 for forward gain.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Turning the circuit into a board',
      paragraphs: [
        'Once we had an electrical model, the next task was to express it as physical microstrip dimensions. Our AWR work incorporated line widths and lengths, junctions, bends, stubs, and the substrate definition. The ideal model and physical model could then be simulated and compared before manufacturing.',
        'The final layouts were exported as Gerber files and sent for PCB fabrication. The board geometry was approximately 50 by 25 mm, with the copper pattern and drill locations derived from the final design.',
      ],
      image: 2,
      fullWidth: true,
      supplement: { label: 'View the original AWR PCB layout', image: 3 },
    },
    {
      heading: 'Results',
      sequence: {
        label: 'Amplifier design',
        values: [
          ['Design frequency', '2.5 GHz'],
          ['Simulated gain at 2.3 GHz', '19.6 dB'],
          ['PCB dimensions', '≈ 50 × 25 mm'],
        ],
      },
      paragraphs: [
        'The final microstrip simulation showed 19.60 dB of forward gain at 2.3 GHz and 17.06 dB at 2.7 GHz. At those same frequencies, both input and output reflection coefficients were below −13 dB. The plots made it possible to evaluate the amplifier as a function of frequency rather than optimizing only at a single point.',
        'The fabricated board also gave us the opportunity to compare physical measurements against the modeled behavior. In the simulation itself, the gain at 2.7 GHz was lower than at 2.3 GHz, demonstrating why impedance matching and gain need to be considered together across the operating band.',
      ],
      image: 4,
      fullWidth: true,
      supplement: { label: 'Compare the ideal transmission-line simulation', image: 5 },
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The biggest lesson was that physical layout is not simply the next step after schematic design. In a microwave circuit, line width, electrical length, substrate properties and discontinuities all affect the result. The process of translating a simulated network into manufacturable geometry made the connection between electromagnetic behavior and circuit design much more concrete.',
        'It also reinforced the importance of distinguishing what a simulation predicts from what a fabricated circuit actually achieves. A promising response in AWR is a starting point for hardware validation, not a substitute for it.',
      ],
    },
  ],
  links: [],
};
