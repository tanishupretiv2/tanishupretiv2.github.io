const ARC_STUDY = {
  description: 'Turn an Android phone into a motion-controlled gamepad for Windows.',
  context: 'Personal Software Engineering Project · Android and Windows',
  intro: 'I built a Kotlin controller for Android and a Python receiver that turns phone motion and touch into virtual Xbox inputs on Windows. I added a timeout to release stale controls after a disconnect. After I changed how the receiver scheduled updates, median latency from local socket send to observed XInput state fell to 1.339 ms. That measurement excludes the phone, Wi-Fi and game rendering.',
  fullWidthLead: true,
  technologies: ['Kotlin', 'Android SDK', 'Python', 'WebSockets', 'UDP discovery', 'ViGEmBus', 'XInput', 'PyInstaller'],
  skills: ['Android development', 'Sensor input processing', 'Real-time networking', 'Windows systems integration', 'Concurrency', 'Input safety', 'Performance profiling', 'Interaction design'],
  images: [
    {
      src: 'assets/projects/arc/drive.webp', width: 1600, height: 723,
      alt: 'Arc Drive interface with live steering indicator, brake, throttle and driving controls',
      caption: 'Drive mode keeps the steering indicator between two independent pedal controls.',
    },
    {
      src: 'assets/projects/arc/settings.webp', width: 1600, height: 738,
      alt: 'Arc Pad screen with two analog sticks, a directional pad, triggers and Xbox face buttons',
      caption: 'I use Pad mode for menus and game actions that need two sticks and a full set of buttons.',
    },
    {
      src: 'assets/projects/arc/pad.webp', width: 1600, height: 738,
      alt: 'Arc Settings screen with Balanced, Precision and Responsive presets and a 45-degree full-lock angle',
      caption: 'The steering settings let me choose a response profile and adjust the tilt needed for full lock.',
    },
  ],
  videos: [
    {
      src: 'assets/projects/arc/driving-demo.mp4',
      duration: 30.4,
      poster: 'assets/projects/arc/driving-poster.jpg',
      width: 1080, height: 1080,
      title: 'Motion steering demonstration',
      caption: 'I recorded the game and Arc together so you can follow the steering and pedal inputs below the gameplay.',
    },
    {
      src: 'assets/projects/arc/racing-demo.mp4',
      duration: 31.766667,
      poster: 'assets/projects/arc/racing-poster.jpg',
      width: 1080, height: 1080,
      title: 'Circuit racing demonstration',
      caption: 'A second driving game controlled with Arc. The recording shows how the controls work in play.',
    },
  ],
  sections: [
    {
      heading: 'Building the controller',
      video: 0, fullWidth: true,
      paragraphs: [
        'I wrote the Android controller in Kotlin and the Windows receiver in Python. After centering the phone in landscape orientation, I mapped tilt to the left analog stick and separate brake and throttle surfaces to the Xbox triggers. That let me steer and modulate both pedals at once.',
      ],
    },
    {
      heading: 'Designing the controls',
      image: 1, fullWidth: true,
      paragraphs: [
        'I kept gear changes and the handbrake within thumb reach in Drive mode. For menus and actions that need a conventional controller, I built Pad mode with two sticks, a direction pad, triggers and buttons.',
      ],
      after: 'I added configurable bindings and named profiles so I could change the steering range, sensitivity, dead zone, inversion and smoothing without reconfiguring the game.',
      followingImage: 2,
    },
    {
      heading: 'From phone motion to Windows input',
      paragraphs: [
        'I combined touch and motion in a shared Kotlin controller model. Each WebSocket message carries a complete input snapshot. My receiver translates it into axes and buttons through ViGEmBus so games can read it using XInput.',
        'I used UDP for local discovery and short-lived codes for pairing, then added QR pairing. Keeping the transport separate let me change the controls without rewriting the receiver.',
      ],
      steps: ['Phone motion and touch', 'Kotlin controller model', 'Local WebSocket', 'Python receiver', 'Virtual Xbox gamepad', 'Windows game'],
    },
    {
      heading: 'Handling interrupted connections',
      paragraphs: [
        'If the phone loses its connection just as I lift my thumb, the game could keep accelerating. I gave each input snapshot a 100 ms lease. When it expires, the receiver neutralizes the controls. It rejects stale or replayed messages and waits for fresh input after recovery.',
        'That limit controls how long the receiver trusts an input. It says nothing about how quickly the game responds.',
      ],
    },
    {
      heading: 'Reducing receiver latency',
      paragraphs: [
        'The receiver originally waited for the next driver tick to apply new input. I kept a single thread in charge of the driver but woke it as soon as a valid snapshot arrived. It still checked timeouts and applied the latest state instead of replaying obsolete inputs.',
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
      after: 'The receiver’s 95th percentile fell from 17.241 ms to 2.056 ms. In a subsequent 15-minute Windows test, I recorded 53,985 input and XInput checks with no unexpected neutral frames or outputs outside the recent input history.',
    },
    {
      heading: 'Testing in games',
      video: 1, fullWidth: true,
      paragraphs: [
        'I tested extensively in Forza Horizon 6 to refine steering, throttle recovery, calibration and button mappings. The two recordings here show other driving games.',
        'Using the phone exposed intermittent link resets and steering discontinuities during recovery. It also showed me which actions were hard to reach with two thumbs. Arc is a development prototype. End-to-end phone-to-game latency and full-session reliability testing are still ongoing.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The Windows measurements helped me isolate a scheduling delay. Driving helped me see a separate problem. After a disconnect, a fast response can still be wrong if it applies an old throttle position. I needed to check both how quickly the receiver applied fresh input and how reliably it let go of stale input.',
      ],
    },
  ],
  links: [{
    name: 'View source on GitHub', href: 'https://github.com/tanishupretiv2/Arc',
    description: 'Native Android controller, Windows receiver, input protocol and experimental verification.',
    access: 'Private repository · Access required', github: true,
  }],
};
