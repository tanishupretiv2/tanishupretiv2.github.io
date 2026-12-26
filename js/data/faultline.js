const FAULTLINE_STUDY = {
  description: 'A lightweight monitor that spots unusual changes in system activity.',
  context: 'Independent project · Windows performance monitoring',
  intro: 'Task Manager is useful when a computer is slowing down, but what if the spike is already over by the time you open it? I wanted something that would keep a recent history of system activity and tell me when a reading looked unusual. That was the idea behind Faultline.',
  technologies: ['Python', 'psutil', 'Windows'],
  skills: ['System monitoring', 'Process telemetry', 'Statistical anomaly detection', 'Time-series analysis', 'CPU utilization'],
  fullWidthLead: true,
  hideLeadImage: false,
  images: [
    {
      src: 'assets/projects/faultline/thumbnail.png', width: 1600, height: 800,
      alt: 'Faultline terminal output during a controlled CPU workload, including the five busy processes',
      caption: 'Faultline flags the CPU spike and lists the five processes generating the test load.',
    },
    {
      src: 'assets/projects/faultline/baseline-output.png', width: 1600, height: 650,
      alt: 'Faultline startup and live CPU, memory and disk measurements with the rolling baseline',
      caption: 'The monitor collects readings and starts calculating a baseline after the first ten samples.',
    },
    {
      src: 'assets/projects/faultline/anomaly-test.png', width: 1280, height: 580,
      alt: 'Synthetic CPU input used to test the rolling mean and three-standard-deviation anomaly threshold',
      caption: 'A known spike in a synthetic input sequence triggers the original detector.',
    },
    {
      src: 'assets/projects/faultline/live-load-test.png', width: 1280, height: 580,
      alt: 'Actual CPU measurements and anomaly flags from a controlled local load test',
      caption: 'Faultline catches the initial increase in CPU activity when the five workers start.',
    },
    {
      src: 'assets/projects/faultline/memory-output.png', width: 1600, height: 650,
      alt: 'Actual Faultline terminal excerpt reporting two memory anomalies and a test worker using 136.3 MB of memory',
      caption: 'In a separate memory allocation test, Faultline flags the rising memory usage.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I wrote the Python collectors for CPU, memory and disk activity, along with a separate collector for individual processes. I normalized per-process CPU usage to the total capacity of the machine, so I could compare it with overall CPU utilization. Each reading also shows the five busiest processes.',
        'I kept up to 60 snapshots in memory. Once there were ten previous samples, the monitor could start comparing new readings against recent activity.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'What counts as unusual?',
      paragraphs: [
        'A CPU reading of 50% might be perfectly normal while gaming and unusual when the machine is idle. Instead of using one fixed utilization threshold, I calculated the mean and standard deviation of the recent readings. Faultline flags an increase of at least three standard deviations above that baseline.',
        'I compare the new reading before adding it to the history, so the spike cannot change the threshold used to evaluate itself.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Results',
      paragraphs: [
        'I tested the prototype with regular Windows applications during development. In a later Linux rerun with five CPU workers, system CPU usage reached 55.5%. Faultline flagged the increase and showed the workers in the process list. A separate memory allocation test also produced memory alerts as system usage rose from around 6% to 7.6%.',
        'The terminal excerpts and CPU chart come from those reruns of the original Python program.',
      ],
      image: 3,
      fullWidth: true,
      report: 4,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'A sudden spike is relatively easy to catch, but if high utilization continues, it gradually becomes part of the rolling baseline. I also found that knowing which processes are busy does not necessarily tell you why a particular application has slowed down. Those were useful problems to think about when I later worked on RootOut.',
      ],
    },
  ],
  links: [],
};
