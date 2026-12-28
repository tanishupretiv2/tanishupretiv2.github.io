const PPG_STUDY = {
  "description": "Designed and tested analog circuitry to extract heartbeat signals from an infrared optical sensor.",
  "context": "ENGR 352 Microelectronics II, UBC",
  "collaborator": "Lexuan Shen",
  "intro": "Every heartbeat produces a small change in the amount of light absorbed by blood beneath the skin. An infrared emitter and photodiode can detect these changes, but the resulting electrical signal is too weak to use directly.",
  "overview": "My lab partner and I developed a series of analog circuits to amplify and filter this signal, detect individual pulses and drive an LED indicator. The project combined circuit simulation with breadboard construction and oscilloscope testing.",
  "technologies": [
    "Analog Circuit Design",
    "Photoplethysmography (PPG)",
    "Operational Amplifiers",
    "Signal Conditioning"
  ],
  "skills": [
    "LTspice",
    "Oscilloscopes",
    "Circuit Debugging",
    "Transistor Circuits"
  ],
  "images": [
    {
      "src": "assets/projects/ppg-heart-rate/optical-sensor.jpg",
      "width": 1536,
      "height": 2048,
      "alt": "Infrared emitter and photodiode, spaced approximately 4.8 mm apart.",
      "caption": "Infrared emitter and photodiode, spaced approximately 4.8 mm apart."
    },
    {
      "src": "assets/projects/ppg-heart-rate/photodiode-amplifier.jpg",
      "width": 2048,
      "height": 1536,
      "alt": "Breadboard implementation of the photodiode amplifier.",
      "caption": "Breadboard implementation of the photodiode amplifier."
    },
    {
      "src": "assets/projects/ppg-heart-rate/raw-pulse-waveform.jpg",
      "width": 2048,
      "height": 1536,
      "alt": "Measured optical pulse signal, approximately 70 mV peak-to-peak.",
      "caption": "Measured optical pulse signal, approximately 70 mV peak-to-peak."
    },
    {
      "src": "assets/projects/ppg-heart-rate/signal-conditioning-circuit.jpg",
      "width": 1070,
      "height": 2048,
      "alt": "Breadboard circuit for filtering and amplifying the pulse signal.",
      "caption": "Breadboard circuit for filtering and amplifying the pulse signal."
    },
    {
      "src": "assets/projects/ppg-heart-rate/amplified-pulse-waveform.png",
      "width": 1000,
      "height": 750,
      "alt": "Pulse signal before and after amplification, with approximately 480 mV peak-to-peak at the second-stage output.",
      "caption": "Pulse signal before and after amplification, with approximately 480 mV peak-to-peak at the second-stage output."
    },
    {
      "src": "assets/projects/ppg-heart-rate/comparator-schematic.png",
      "width": 1886,
      "height": 742,
      "alt": "LTspice schematic of the photodiode amplifier, signal conditioning and hysteretic comparator.",
      "caption": "LTspice schematic of the photodiode amplifier, signal conditioning and hysteretic comparator."
    },
    {
      "src": "assets/projects/ppg-heart-rate/comparator-waveform.png",
      "width": 1060,
      "height": 790,
      "alt": "Measured analog pulse (yellow) and comparator output (blue).",
      "caption": "Measured analog pulse (yellow) and comparator output (blue)."
    },
    {
      "src": "assets/projects/ppg-heart-rate/led-pulse-circuit.png",
      "width": 1079,
      "height": 606,
      "alt": "Working breadboard implementation of the pulse generator and LED driver.",
      "caption": "Working breadboard implementation of the pulse generator and LED driver."
    },
    {
      "src": "assets/projects/ppg-heart-rate/monostable-waveform.jpg",
      "width": 2048,
      "height": 1536,
      "alt": "Monostable output during function-generator testing, with a pulse duration of approximately 100 ms.",
      "caption": "Monostable output during function-generator testing, with a pulse duration of approximately 100 ms."
    }
  ],
  "sections": [
    {
      "heading": "My contributions",
      "paragraphs": [
        "Worked on the infrared sensing circuit and transimpedance amplifier to convert small photodiode currents into measurable voltage signals.",
        "Designed and tested analog signal-conditioning stages to filter and amplify the pulse waveform.",
        "Implemented a comparator with hysteresis to convert the conditioned analog signal into digital pulses.",
        "Built and tested a differentiator, transistor-based monostable multivibrator and LED driver.",
        "Used LTspice simulations and oscilloscope measurements to evaluate circuit behaviour and troubleshoot discrepancies.",
        "",
        " not imply exclusive ownership of work completed jointly."
      ],
      "image": 1
    },
    {
      "heading": "Optical sensing",
      "paragraphs": [
        "An infrared emitter and photodiode placed approximately 4.8 mm apart captured variations in reflected light. A transimpedance amplifier with approximately 2.2 MΩ of feedback resistance converted the photodiode current into a measurable voltage."
      ],
      "image": 2,
      "fullWidth": true
    },
    {
      "heading": "Signal conditioning",
      "paragraphs": [
        "Filtering and amplification helped isolate the pulse waveform and increase its amplitude. The second amplification stage used a gain of approximately 20 V/V and a 2.5 V bias reference."
      ],
      "image": 3,
      "fullWidth": false,
      "followingImage": 4
    },
    {
      "heading": "Pulse detection",
      "paragraphs": [
        "A comparator with hysteresis converted the conditioned analog waveform into digital transitions while reducing sensitivity to small voltage fluctuations near the switching threshold."
      ],
      "image": 5,
      "fullWidth": true,
      "followingImage": 6
    },
    {
      "heading": "Pulse generation",
      "paragraphs": [
        "A differentiator and transistor-based monostable circuit produced controlled-duration pulses for an LED indicator."
      ],
      "image": 7,
      "fullWidth": false,
      "followingImage": 8
    },
    {
      "heading": "Results",
      "sequence": {
        "label": "Individual circuit-stage measurements",
        "columns": 4,
        "values": [
          [
            "Measured optical pulse signal before the second amplification stage.",
            "70 mVpp"
          ],
          [
            "Measured output after signal conditioning and amplification.",
            "480 mVpp"
          ],
          [
            "Measured monostable pulse duration during separate function-generator testing.",
            "~100 ms"
          ],
          [
            "Measured spacing between the infrared emitter and photodiode.",
            "4.8 mm"
          ]
        ]
      }
    },
    {
      "heading": "What I learned",
      "paragraphs": [
        "Working with a signal this small made component selection, biasing, filtering and oscilloscope configuration particularly important. Comparing simulated waveforms with physical measurements helped me understand how individual circuit stages affect the quality of the resulting signal."
      ]
    }
  ]
};
