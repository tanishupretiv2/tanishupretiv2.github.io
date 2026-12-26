const ULTRASONIC_ALARM_STUDY = {
  description: 'An embedded alarm clock with wireless time adjustment and contactless snoozing.',
  context: 'ENGR 359 · Microcomputer Engineering · University of British Columbia, Okanagan',
  intro: 'Rather than reaching for a button when an alarm goes off, I wanted to make the snooze action contactless. The project combined a programmable clock, a Bluetooth serial connection and an ultrasonic sensor. The interesting part was making the same microcontroller manage timekeeping, physical controls, distance measurements and the alarm output.',
  technologies: ['C++', 'Energia', 'UART', 'Bluetooth', 'Ultrasonic sensing', 'LCD'],
  skills: ['Embedded firmware', 'Peripheral integration', 'State-machine logic', 'Hardware interrupts', 'Serial communication', 'PWM', 'Sensor interfacing'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/ultrasonic-alarm/boosterpack.jpg', width: 512, height: 512,
      alt: 'Texas Instruments Educational BoosterPack MKII with a joystick, color display and pushbuttons',
      caption: 'TI Educational BoosterPack MKII. The original firmware matches this board’s peripheral libraries and pin assignments. Product photo: Fab.to.Lab.',
    },
    {
      src: 'assets/projects/ultrasonic-alarm/ultrasonic-module.png', width: 512, height: 512,
      alt: 'HC-SR04-style ultrasonic distance sensor showing its transmitter, receiver and four-pin interface',
      caption: 'An example of the trigger-and-echo ultrasonic sensor interface used for gesture snooze; exact original module unverified. Photo: SparkFun (CC BY 2.0).',
    },
    {
      src: 'assets/projects/ultrasonic-alarm/echo-timing.png', width: 1280, height: 620,
      alt: 'Calculated echo pulse widths for two distances, illustrating the 20-centimeter snooze threshold',
      caption: 'The firmware uses a 20 µs trigger pulse and converts echo duration into distance. The example durations are calculated from the original conversion factor, not oscilloscope measurements.',
    },
    {
      src: 'assets/projects/ultrasonic-alarm/snooze-timeline.png', width: 1280, height: 620,
      alt: 'Illustrative execution trace showing the alarm at 07:59, a hand detection, and rescheduling to 08:00',
      caption: 'An example of the implemented rollover logic. The alarm moves to the next clock minute while the buzzer is silenced.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked on the C++ alarm firmware in Energia, including the configurable clock and alarm, ultrasonic hand detection, and Bluetooth time adjustment using a serial terminal app. The project brought these features together with the development board’s display, joystick, buttons and buzzer.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'Making the clock respond to inputs',
      paragraphs: [
        'The firmware maintains hours, minutes and seconds using a millis()-based one-second schedule, with rollover logic for a 12-hour clock. A state variable separates the normal clock display, time-setting fields, alarm-setting fields and active alarm mode. The LCD shows the current time and alarm setting, while the joystick lets the user adjust the selected field.',
        'Button interrupts handle field selection, alarm enable and alarm dismissal, with a 200 ms debounce interval. The firmware also reads the OPT3001 ambient light sensor and adjusts the LCD backlight using PWM. This made the clock responsive to both physical interaction and changes in the surrounding light.',
      ],
    },
    {
      heading: 'Snoozing the alarm without touching it',
      paragraphs: [
        'When the configured alarm time matches the clock, the firmware activates the buzzer and begins ranging. The ultrasonic interface sends a 20 microsecond trigger pulse, measures the echo pulse with pulseIn(), and converts its duration into an estimated distance. A nonzero reading below 20 cm is interpreted as a nearby hand.',
        'On detection, the code silences the buzzer, returns to the clock display and reschedules the alarm to the next clock minute. The rollover logic also handles the change from minute 59 to minute 0. The sensor is therefore part of the alarm interaction, rather than just a standalone distance readout.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Distance measurement',
      paragraphs: [
        'The echo pulse width determines the calculated distance. The figure illustrates the firmware’s threshold by comparing two example distances.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Changing the time from a phone',
      paragraphs: [
        'For remote adjustment, the Bluetooth module communicates with the microcontroller through Serial1 at 9,600 baud. A serial Bluetooth terminal app sends character commands that select the hours, minutes or seconds field. The firmware accumulates numeric input and constrains the setting to the corresponding time range.',
        'The phone uses the serial interface directly rather than requiring a custom mobile application. It separates the control method from the clock hardware, while the onboard controls remain available.',
      ],
    },
    {
      heading: 'Putting the functions together',
      paragraphs: [
        'The implementation combines a configurable clock and alarm, physical and Bluetooth time adjustment, a proximity-triggered snooze, audible and visual indications, and light-dependent display brightness. The configured thresholds and timing values are firmware parameters rather than measured performance claims.',
        'The alarm remains enabled when a gesture snoozes it; dismissing it with a button instead disables the alarm and switches off the buzzer. Those are separate interactions with distinct behavior.',
      ],
      image: 3,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'This project taught me how much coordination a small embedded application requires. A sensor measurement, an interrupt and an incoming serial character all affect shared application state. Separating the modes makes it possible to reason about what the device should do in each situation.',
        'If I were revisiting the design, I would make ultrasonic ranging nonblocking, validate serial input more strictly and test clock rollover and consecutive snooze events independently. Those are useful improvements to reliability without changing the basic interaction.',
      ],
    },
  ],
  links: [],
};
