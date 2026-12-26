const IOT_TEMPERATURE_MONITORING_STUDY = {
  description: 'Remote temperature monitoring and classification using MQTT and AWS.',
  context: 'ENGR 453 · Internet of Things · UBC Okanagan',
  intro: 'Sending sensor readings to the cloud is only half of a monitoring system. I wanted the originating device to receive something useful in return. For this lab, I connected a local Ubuntu virtual machine and an AWS EC2 instance through AWS IoT Core, then built a two-way messaging pipeline that classified temperature readings and returned a status to the local machine.',
  technologies: ['Python', 'MQTT', 'AWS IoT Core', 'Amazon EC2', 'AWS IoT Device SDK', 'Ubuntu', 'VirtualBox'],
  skills: ['IoT architecture', 'Publish-subscribe messaging', 'Cloud computing', 'Telemetry processing', 'Certificate-based authentication', 'Distributed systems'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/iot-temperature-monitoring/thumbnail.png', width: 1600, height: 800,
      alt: 'Six simulated temperature readings returned by the MQTT monitoring system across cool, normal and hot classifications',
      caption: 'Six readings from the original test output, plotted against the classification thresholds. The temperature inputs were simulated; the returned statuses came from the running AWS pipeline.',
    },
    {
      src: 'assets/projects/iot-temperature-monitoring/mqtt-flow.png', width: 1400, height: 620,
      alt: 'Two-way MQTT communication between an Ubuntu virtual machine and EC2 through AWS IoT Core',
      caption: 'The implemented message flow: temperature readings travel to EC2 and classification results travel back through a separate MQTT topic.',
    },
    {
      src: 'assets/projects/iot-temperature-monitoring/cloud-output.png', width: 931, height: 340,
      alt: 'Original EC2 terminal output showing received temperatures being classified and sent back to Thing 1',
      caption: 'EC2 processing the incoming temperature messages and publishing the corresponding classifications.',
    },
    {
      src: 'assets/projects/iot-temperature-monitoring/edge-output.png', width: 977, height: 380,
      alt: 'Original Ubuntu terminal output showing six temperature messages followed by their returned status',
      caption: 'The local client receiving a status for each of the six displayed readings.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I configured the two AWS IoT clients and wrote the Python programs for both ends of the system. On the local machine, I implemented periodic telemetry publishing and an MQTT callback for incoming responses. On EC2, I implemented message parsing, temperature classification and response publishing.',
        'I also configured certificate-based authentication, set up connection interruption and resubscription callbacks, and tested the complete message exchange from both terminals.',
      ],
    },
    {
      heading: 'Connecting the local device to the cloud',
      paragraphs: [
        'The two clients connected to AWS IoT Core using mutual TLS. The local client published to the Thing 2 topic while the EC2 client subscribed to it. Results travelled back through the Thing 1 topic. I used MQTT QoS 1 for both directions, which provides at-least-once message delivery.',
        'I initially tried reading the CPU temperature inside the Ubuntu virtual machine, but VirtualBox did not expose the required hardware sensors. Instead of making the entire test dependent on physical hardware, I generated simulated readings between 35 and 90°C every five seconds. This let me test the actual network and cloud processing behaviour independently of the data source.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Turning telemetry into a status',
      paragraphs: [
        'On EC2, the incoming message was converted into a numeric temperature. Readings below 50°C were classified as Cool, readings from 50°C up to but not including 70°C as Normal, and readings of 70°C or above as Warning: Hot! The response included the original temperature and its status so the local client could associate the classification with the reading it sent.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Results',
      paragraphs: [
        'The final test demonstrated working bidirectional MQTT communication between the virtual machine and EC2. All six readings shown in the local terminal received the expected classification, covering all three temperature ranges. For example, 36.51°C returned Cool, 69.92°C returned Normal, and 77.72°C returned Warning: Hot!',
        'The chart shows the recorded test sequence against the thresholds used by the EC2 classifier. The five-second interval was the configured publish cadence, not a measured network latency.',
      ],
      image: 0,
      fullWidth: true,
      supplement: { label: 'Local client output', image: 3 },
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The most useful lesson was separating data acquisition from the rest of the system. Even when a virtual machine cannot read a physical sensor, it is still possible to develop and test the messaging and cloud processing layers using simulated input.',
        'I also learned why an IoT application needs to account for connection state and subscriptions rather than assume the network will always be available. Implementing the publish-subscribe flow and session callbacks gave me practical experience with the communication layer that a physical monitoring device could use later.',
      ],
    },
  ],
  links: [],
};
