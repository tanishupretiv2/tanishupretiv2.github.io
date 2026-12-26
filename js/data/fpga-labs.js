const FPGA_LABS_STUDY = {
  description: 'Building arithmetic accelerators, streaming image filters and an FPGA memory mapper.',
  context: 'ECE1756 · Reconfigurable Computing and FPGA Architecture · University of Toronto',
  intro: 'How much hardware does it take to perform a calculation every clock cycle? I explored that question across three FPGA labs: first by accelerating a mathematical function, then by processing images as a stream, and finally by deciding where thousands of logical memories should live on a chip.',
  technologies: ['SystemVerilog', 'Intel Quartus Prime', 'ModelSim', 'Python'],
  skills: ['RTL design', 'Pipelining', 'Fixed-point arithmetic', 'Timing analysis', 'Streaming datapaths', 'Hardware verification', 'FPGA resource allocation', 'Memory architecture'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/fpga-labs/pipeline-waveform.png', width: 1091, height: 552,
      alt: 'ModelSim waveform of the pipelined exponential circuit with clock, valid and ready signals',
      caption: 'Simulation of the pipelined datapath with changes in input validity and receiver readiness.',
    },
    {
      src: 'assets/projects/fpga-labs/pipeline-rtl.png', width: 1593, height: 149,
      alt: 'Quartus RTL schematic of the pipelined arithmetic circuit',
      caption: 'The arithmetic stages and registers in the synthesized pipeline.',
    },
    {
      src: 'assets/projects/fpga-labs/convolution-rtl.png', width: 1200, height: 354,
      alt: 'RTL schematic of the convolution engine',
      caption: 'The convolution datapath, including arithmetic operators and control logic.',
    },
    {
      src: 'assets/projects/fpga-labs/convolution-waveform.png', width: 1070, height: 273,
      alt: 'ModelSim waveform for the full-size Hinton image convolution test',
      caption: 'Simulation of the 512 × 512 image test (Test 7a).',
    },
    {
      src: 'assets/projects/fpga-labs/convolution-test.png', width: 766, height: 208,
      alt: 'Testbench output confirming that all pixels match the golden convolution result',
      caption: 'The final pixel comparisons and pass message from Test 7a.',
    },
    {
      src: 'assets/projects/fpga-labs/exponential-accuracy.png', width: 581, height: 391,
      alt: 'Plot comparing the exponential function with the pipelined fixed-point hardware approximation',
      caption: 'The original numerical comparison. The fixed-point polynomial diverges from the exact exponential as the input increases.',
    },
  ],
  sections: [
    {
      heading: 'What I built',
      paragraphs: [
        'I implemented pipelined and resource-sharing datapaths for a fixed-point exponential approximation, built a streaming 3 × 3 convolution engine in SystemVerilog, and developed a Python RAM mapper. I used ModelSim for functional testing and Quartus timing and resource reports to understand the cost of each hardware design.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'One calculation, two architectures',
      paragraphs: [
        'For the first lab, I approximated eˣ using a fifth-degree Taylor polynomial evaluated in Horner form. The pipelined version places registers between arithmetic stages so new inputs can advance while earlier ones are still being processed. I also built a shared-operator version using a state machine to reuse one multiplier and one adder.',
        'Both designs used unsigned Q2.14 inputs and Q7.25 intermediate values and outputs. I used validity registers in the pipeline and a finite-state machine in the shared datapath to control the sequence of operations. Each archived test run contains 50 outputs within the course’s 0.045 absolute-error tolerance against the reference polynomial.',
      ],
      supplement: { label: 'View the pipeline RTL', image: 1 },
    },
    {
      heading: 'Processing an image without storing it all',
      paragraphs: [
        'I implemented a streaming convolution engine for 512-pixel-wide grayscale images. Rather than buffering the entire image, I kept three rows of pixels and formed a moving 3 × 3 neighborhood. Nine signed filter coefficients determine the multiply-accumulate operation, with the final value clipped to the 8-bit output range.',
        'The engine consumed a zero-padded input stream and produced one result for each complete 3 × 3 window. I included the arriving pixel directly in the calculation and held the output and line buffers when the receiver stalled. This allowed the filter to work on successive rows without storing the full image.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Mapping memory to hardware',
      paragraphs: [
        'The final lab moved from writing RTL to designing an architecture-aware mapping tool. I wrote a Python mapper that reads logical RAM dimensions and access modes, then evaluates possible implementations using lookup-table RAM, 8 kbit block RAM and 128 kbit block RAM.',
        'Wide memories require parallel blocks; deep memories require blocks in series. I accounted for the additional decoding and multiplexing logic, checked candidate configurations against the modeled architecture constraints and selected mappings based on their estimated logic-block cost. The tool produces a mapping file and estimates the area required by each benchmark circuit.',
      ],
    },
    {
      heading: 'The timing and resource trade-off',
      paragraphs: [
        'Quartus post-fit timing analysis reported 188.71 MHz for my pipelined design, about 4.2 times the 44.8 MHz baseline in the lab. The shared-operator design reached 224.77 MHz and used two DSP blocks rather than nine, a 78% reduction in DSP usage.',
        'A higher clock frequency did not automatically mean more results per second. The pipeline can accept an input every cycle, whereas the shared state machine needs 11 cycles between consecutive inputs without stalls. At the reported clock frequencies, this corresponds to theoretical single-instance rates of 188.71 and 20.43 million results per second, respectively. I also compared the hardware approximation against the exact exponential to explore numerical error.',
      ],
      sequence: { label: 'Estimated single-instance throughput (without stalls)', unit: 'M results/s', max: 200, values: [['Baseline', 44.8], ['Pipelined', 188.71], ['Shared operators', 20.43]] },
      supplement: { label: 'View the original accuracy plot', image: 5 },
    },
    {
      heading: 'Verifying the convolution engine',
      paragraphs: [
        'The archived simulation captures show all 12 documented tests passing their reference-pixel comparisons. In the 512 × 512 Hinton image test, all 262,144 output pixels matched the reference. The synthesis results recorded a maximum clock frequency of 45.27 MHz and eight DSP blocks.',
        'The datapath uses three 514-pixel line buffers to process the padded stream and a signed accumulator to handle both positive and negative filter coefficients. Comparing the expected and actual output pixels gave me a direct way to verify the filtering logic, independent of synthesis timing.',
      ],
      image: 3,
      fullWidth: true,
      report: 4,
    },
    {
      heading: 'Memory mapping at benchmark scale',
      paragraphs: [
        'The mapper generated 15,249 distinct logical RAM assignments across 69 benchmark circuits. Of these, 7,593 used LUT RAM and 7,656 used 8 kbit block RAM. A later replay using the archived RAM dimensions reproduced every mapping and confirmed the recorded width, depth, port-mode and tiling constraints under the modeled architecture. The cost function is a local heuristic rather than a guarantee of globally optimal placement.',
      ],
      sequence: { label: 'Logical RAM assignments in the generated mapping', unit: 'RAMs', max: 8000, values: [['LUT RAM', 7593], ['8 kbit block RAM', 7656]] },
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The biggest lesson was that improving one hardware metric can make another worse. A design with fewer DSPs and a faster clock can still have lower throughput if it needs more cycles for each calculation. Evaluating both designs gave me a better understanding of when to pipeline and when to reuse hardware.',
        'The convolution and RAM mapping labs made the cost of moving and storing data just as tangible as the cost of arithmetic. I learned to consider buffering, memory layout, address decoding and control logic alongside the computation itself, especially when designing accelerators.',
      ],
    },
  ],
  links: [],
};
