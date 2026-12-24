const ARC_STUDY = {
  description: 'Turn an Android phone into a motion-controlled gamepad for Windows.',
  context: 'Personal Software Engineering Project · Android and Windows',
  intro: 'A phone already has motion sensors, a touchscreen and a wireless connection. I wanted to see whether those could replace a conventional controller for racing games without requiring game-specific integration. Arc turns phone tilt into steering and touch gestures into independent analog pedals, while a Windows receiver exposes the controls as a virtual Xbox gamepad.',
  technologies: ['Kotlin', 'Android SDK', 'Python', 'WebSockets', 'UDP discovery', 'ViGEmBus', 'XInput', 'PyInstaller'],
  skills: ['Android development', 'Sensor input processing', 'Real-time networking', 'Windows systems integration', 'Concurrency', 'Input safety', 'Performance profiling', 'Interaction design'],
  images: [
    {
      src: 'assets/projects/arc/drive.webp', width: 1600, height: 723,
      alt: 'Arc Drive interface with live steering indicator, brake, throttle and driving controls',
      caption: 'Actual Arc Drive interface. Independent pedal inputs, motion steering and driving actions are available on one screen.',
    },
    {
      src: 'assets/projects/arc/pad.webp', width: 1600, height: 738,
      alt: 'Arc Pad interface with dual analog sticks, direction pad, triggers and Xbox buttons',
      caption: 'Pad mode provides conventional gamepad inputs for navigation and game actions.',
    },
    {
      src: 'assets/projects/arc/settings.webp', width: 1600, height: 738,
      alt: 'Arc steering configuration screen with driving presets and adjustable full-lock steering angle',
      caption: 'Steering configuration with selectable response presets and adjustable full-lock angle.',
    },
  ],
  videos: [
    {
      src: 'assets/projects/arc/driving-demo.mp4',
      duration: 30.4,
      poster: 'assets/projects/arc/driving-poster.jpg',
      width: 1080, height: 1080,
      title: 'Motion steering demonstration',
      caption: 'Recorded gameplay above the live Arc Drive interface. Steering and pedal values change as the car is driven.',
    },
    {
      src: 'assets/projects/arc/racing-demo.mp4',
      duration: 31.766667,
      poster: 'assets/projects/arc/racing-poster.jpg',
      width: 1080, height: 1080,
      title: 'Circuit racing demonstration',
      caption: 'A second game controlled using Arc. The recording demonstrates functioning input, not a measured end-to-end latency benchmark.',
    },
  ],
  sections: [
    {
      heading: 'Making a phone feel like a controller',
      paragraphs: [
        'I built Arc as a personal cross-platform project, developing the native Android controller and the Windows receiver. In Drive mode, the phone is held upright in landscape like a steering wheel. After centering, its rotation controls the left analog stick, while separate touch surfaces control throttle and brake through the Xbox triggers.',
        'The driving interface keeps frequently used actions within reach of two thumbs, including gear changes and the handbrake. I recorded the controller alongside gameplay to show how live steering and pedal inputs translate into driving.',
      ],
      video: 0,
    },
    {
      heading: 'Designing the controls',
      paragraphs: [
        'I implemented a full gamepad mode for menus and conventional buttons, configurable bindings and named driving profiles. Steering range, sensitivity, dead zone, inversion and smoothing can be adjusted without changing the Windows game configuration.',
        'The layout separates the motion-driven steering interface from the more familiar dual-stick gamepad. This lets the user switch between driving and conventional navigation without reaching for a separate controller.',
      ],
      image: 1,
      supplement: {
        label: 'Driving profiles and steering settings',
        image: 2,
        text: 'The settings page provides adjustable steering parameters and response presets so the controller can be tuned for different driving preferences.',
      },
    },
    {
      heading: 'From motion to a Windows gamepad',
      paragraphs: [
        'The Android app processes motion and touch input in a shared Kotlin controller core. I designed the receiver to accept complete input snapshots through a local WebSocket connection, translate them into Xbox controller axes and buttons and expose them through ViGEmBus. Games consume standard XInput rather than needing a custom integration.',
        'Local network discovery and short-lived pairing codes allow the phone to connect to the PC. Later development added QR-based pairing. I kept the input transport separate from presentation and settings so that changing the phone interface would not require rewriting the receiver.',
      ],
      steps: ['Phone motion and touch', 'Kotlin controller model', 'Local WebSocket', 'Python receiver', 'Virtual Xbox gamepad', 'Windows game'],
    },
    {
      heading: 'Designing for interrupted connections',
      paragraphs: [
        'A wireless controller is different from an ordinary data stream: if the driver releases the throttle and the release packet never arrives, the game could continue applying it. I designed the input protocol around freshness rather than assuming the last received input was still valid.',
        'The receiver independently expires input using a 100 ms lease. It neutralizes axes and buttons when the lease expires, rejects stale or replayed messages and requires fresh inputs after recovery. This is a freshness policy, not a guarantee that the physical phone-to-game response takes exactly 100 ms.',
      ],
    },
    {
      heading: 'Reducing receiver latency',
      paragraphs: [
        'An early implementation waited for the periodic driver loop before applying new input. Measurements showed that this added roughly one scheduling tick. I changed the existing single driver owner to wake immediately on a valid snapshot while retaining its timeout checks, and coalesced obsolete input snapshots instead of replaying them.',
      ],
      comparison: {
        max: 20, unit: 'ms', series: ['Before', 'After'],
        rows: [
          ['Median', [15.817], [1.339]],
          ['95th percentile', [17.241], [2.056]],
          ['99th percentile', [17.671], [3.007]],
        ],
        note: '512 distinct test transitions through real Windows XInput. Measured from local socket send to observed XInput state; excludes physical Android input, Wi-Fi radio, waiting for a grant and game rendering.',
      },
      after: 'The local receiver p95 fell from 17.241 ms to 2.056 ms. A subsequent 15-minute Windows-side test recorded 53,985 input/XInput checks with no unexpected neutral frames or outputs outside recent sent history. These were controlled receiver tests, not end-to-end phone or game latency measurements.',
    },
    {
      heading: 'Testing the actual driving experience',
      paragraphs: [
        'I extensively tested Arc with Forza Horizon 6 during development, using it to refine steering behaviour, throttle recovery, calibration and controller mappings. The gameplay recordings in this case study demonstrate Arc operating in two additional driving games.',
        'Testing on an Android phone exposed issues that the automated receiver tests missed, including intermittent link resets, steering continuity during recovery and the ergonomics of fitting driving actions into two thumbs. Arc remains a development prototype. Formal end-to-end latency and full-session reliability testing are still ongoing.',
      ],
      video: 1,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'A low receiver latency is only one part of a responsive controller. Motion processing, touch handling, transport freshness, the Windows driver and the game all contribute to the experience. The engineering challenge is balancing responsiveness with predictable recovery when one of those layers stops producing fresh input.',
        'Testing the receiver independently helped isolate its scheduling delay. Testing on an actual phone and game then showed where the synthetic measurements stopped being sufficient.',
      ],
    },
  ],
  links: [{
    name: 'Arc', href: 'https://github.com/tanishupretiv2/Arc',
    description: 'Native Android controller, Windows receiver, input protocol and experimental verification.',
    access: 'Private repository · Access required', github: true,
  }],
};
