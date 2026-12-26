const BRUSHLESS_MOTOR_STUDY = {
  description: 'Designing and building a brushless motor with 3D-printed parts and three-phase control.',
  context: 'ENGR 320 · University of British Columbia, Okanagan',
  collaborator: 'Andrew Manson, Coran McColm and Zachary Bender',
  intro: 'Instead of buying a complete motor, we wanted to build one from the ground up. Our design used a 3D-printed rotor and stator, hand-wound coils, permanent magnets and a separate electronic controller. The challenge was getting the mechanical and electrical parts to work together in a motor intended for rotation in either direction.',
  technologies: ['SolidWorks', '3D printing', 'PLA', 'BLDC motors', 'Sensorless three-phase motor driver'],
  skills: ['Electromechanical design', 'CAD modeling', 'Hardware prototyping', 'Motor control', 'Circuit integration', 'Hardware troubleshooting'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/brushless-dc-motor/thumbnail.jpg', width: 2048, height: 946,
      alt: 'Final yellow 3D-printed motor with copper windings, shaft supports and electronic driver on a wooden base',
      caption: 'The final motor assembly, including the external three-phase driver and revised shaft supports.',
    },
    {
      src: 'assets/projects/brushless-dc-motor/cad-assembly.jpg', width: 1281, height: 1071,
      alt: 'Original CAD render of the rotor, stator and central shaft assembly',
      caption: 'The original CAD assembly showing how the rotor fits between the stator components.',
    },
    {
      src: 'assets/projects/brushless-dc-motor/rotor-printing.jpg', width: 2048, height: 1536,
      alt: 'Original photograph of a rotor being fabricated on a 3D printer',
      caption: 'Fabricating the first rotor using a PLA filament printer.',
    },
    {
      src: 'assets/projects/brushless-dc-motor/wound-stator.jpg', width: 1536, height: 2048,
      alt: 'Close-up of the 3D-printed stator with manually wound red coils',
      caption: 'Hand-wound coils on the printed stator, with the mechanical supports visible.',
    },
    {
      src: 'assets/projects/brushless-dc-motor/assembled-motor.jpg', width: 1536, height: 2048,
      alt: 'Motor assembly and controller mounted on a wooden base',
      caption: 'One of the intermediate builds, with the winding assembly, shaft and controller mounted together.',
    },
    {
      src: 'assets/projects/brushless-dc-motor/three-phase-driver.jpg', width: 1495, height: 2048,
      alt: 'Close-up of the sensorless three-phase motor driver circuit board',
      caption: 'The off-the-shelf sensorless BLDC controller used in the project.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked on the SolidWorks motor design, fabrication and assembly of the 3D-printed components, and integration of the motor controller. That involved bringing the CAD geometry into a physical assembly with hand-wound coils and two bearings supporting the shaft. I also participated in electrical and mechanical troubleshooting as we tested the assembled motor.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'Designing the motor from scratch',
      paragraphs: [
        'We chose an inrunner configuration, placing the permanent-magnet rotor inside the stationary coil assembly. I used SolidWorks to visualize how the rotor, stator and shaft would fit together before manufacturing the parts. The design used three coils with approximately 40 turns each, neodymium magnets, and a quarter-inch aluminum shaft supported by two 607 RS bearings.',
        'Printing the PLA parts gave us a practical way to revise the geometry without machining a new assembly every time. The initial six-pole rotor and a subsequent four-pole design let us explore how the magnet arrangement influenced the motor concept.',
      ],
      image: 1,
      fullWidth: true,
      supplement: { label: 'See the original rotor being printed', image: 2 },
    },
    {
      heading: 'When the winding started changing the geometry',
      paragraphs: [
        'The first build revealed an unexpected mechanical problem: winding the wire around the printed stator pulled its sides inward, introducing friction. We added a wooden spacer to resist that deformation and hook screws to hold the bearings in position. The revised support arrangement helped keep the shaft aligned while the coils were wrapped.',
        'This was a useful example of how an electrical design decision can change mechanical tolerances. The coil needed enough turns to produce a magnetic field, but winding tension could not be allowed to interfere with rotor clearance.',
      ],
      image: 3,
      fullWidth: true,
    },
    {
      heading: 'Controlling a brushless motor',
      paragraphs: [
        'Rather than relying on mechanical brushes, the design used a sensorless three-phase motor driver. The controller switches the stator phases in sequence to create a rotating magnetic field, using back EMF to estimate rotor position once the motor is moving. Reversing the commutation sequence is the principle behind bidirectional BLDC control.',
        'We integrated the purchased controller with the windings and used a 9 V supply in the project. The driver was an existing module, so our work was focused on connecting and testing it with the motor we built rather than developing a new inverter PCB.',
      ],
      image: 5,
      fullWidth: true,
    },
    {
      heading: 'Testing and iterating',
      paragraphs: [
        'The team completed the physical prototype and used successive builds to address winding deformation and shaft alignment. During electrical testing, we compared the operation of our controller with another group’s controller to isolate a suspected fault in one phase. We also investigated magnet pole arrangement and the available winding space as factors affecting motor performance.',
        'The final assembly brought the motor, mechanical supports and electronic drive together. The next step would be to characterize speed, torque and bidirectional operation under repeatable test conditions.',
      ],
      image: 4,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'This project gave me a much more practical understanding of how electromagnetic design, mechanical tolerances and power electronics interact. A motor can have a sensible CAD assembly and still behave differently once the coils are wound, the bearings are constrained and the driver is connected.',
        'I also learned the importance of testing subsystems separately. Comparing the controller against another unit was more informative than assuming every issue came from the motor geometry itself. Given another iteration, I would characterize the phase windings, check rotor clearance and validate direction, speed and torque independently.',
      ],
    },
  ],
  links: [],
};
