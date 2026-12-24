const ROOTOUT_STUDY = {
  description: 'Investigating why Windows applications slow down.',
  context: 'Graduate Engineering Team Project · University of Toronto',
  collaborator: 'Alex McRae',
  intro: 'Two applications can feel equally slow. One might be waiting for CPU time while the other has twice as much work to do. Task Manager shows which processes are busy. Alex and I built RootOut to investigate which of them, if any, was slowing an application down.',
  technologies: ['Python', 'PowerShell', 'PySide6', 'OpenAI API', 'Ollama', 'ETW', 'PresentMon', 'psutil'],
  skills: ['Windows systems programming', 'Performance profiling', 'System telemetry', 'Experimental design', 'LLM integration', 'Model evaluation', 'Desktop application development'],
  images: [
    {
      src: 'assets/projects/rootout/main.png', width: 2460, height: 1620,
      alt: 'RootOut desktop window with the foreground shortcut and investigation controls',
      caption: 'Windows desktop app at startup. Offline UI fixture with monitoring and shortcut registration disabled.',
    },
    {
      src: 'assets/projects/rootout/options.png', width: 2460, height: 2130,
      alt: 'Measurement options with instrumented task completion selected',
      caption: 'Selecting a signal for a test application in the desktop fixture. No investigation was run.',
    },
    {
      src: 'assets/projects/rootout/report.png', width: 3126, height: 1128,
      alt: 'Completed VS Code report. All 20 window probes succeeded with a median response of 0.08 ms. Without a baseline, the report could not establish a cause.',
      caption: 'A saved VS Code investigation displayed in the current RootOut report pane. Fast window replies left typing and rendering delays unresolved.',
    },
    {
      src: 'assets/projects/rootout/research-results.png', width: 2210, height: 816,
      alt: 'Earlier development benchmark comparing measured delays and five methods on twelve frozen cases',
      caption: 'November 17 · Development dataset only. The predictions reuse the same 12 cases. They do not measure accuracy on new applications.',
    },
  ],
  sections: [
    {
      heading: 'Building the application', image: 1,
      paragraphs: [
        'I built the PySide6 desktop app, the background CPU monitor and parts of the diagnostic pipeline. RootOut runs in the Windows tray and keeps up to two minutes of CPU activity in memory. Pressing Ctrl+Alt+R captures the foreground application along with the history leading up to the shortcut.',
        'I wanted to preserve the seconds before someone noticed a stall. By the time they opened a monitor and found the right process, the burst of activity could already be over.',
      ],
    },
    {
      heading: 'Choosing what to measure',
      report: 2,
      paragraphs: [
        'A window can answer messages promptly while a compiler behind it takes twice as long to finish. We separated the signal that tells us an application slowed down from the system activity that might explain why.',
        'For an unresponsive window we timed replies. For rendering we supported optional PresentMon frame intervals. For a task such as compilation we could instrument the operation itself. ETW scheduling traces require Windows permissions and were unavailable during the compilation study.',
      ],
      steps: ['Capture app', 'Measure a task', 'Collect telemetry', 'Compare evidence', 'Optional AI review', 'Report findings'],
      after: 'I connected the optional investigator to bounded, read-only checks. Once enabled for a session, it can request more measurements and propose explanations through OpenAI or Ollama. It cannot pause applications or establish a cause just by naming one.',
    },
    {
      heading: 'Two slowdowns, two different causes',
      kicker: 'November 19 · Controlled compilation study',
      paragraphs: [
        'We pinned a Python compiler to one logical CPU and timed it compiling 132 real source files. We then ran a competing process on the same CPU. In a separate condition we doubled the input to 264 files.',
      ],
      comparison: {
        max: 1000, unit: 'ms', series: ['Elapsed time', 'Compiler CPU time'],
        rows: [
          ['Normal · 132 files', [416, 430], null],
          ['CPU contention · 132 files', [837, 886], [406]],
          ['Extra work · 264 files', [861, 871], [813, 859]],
        ],
        note: 'Ranges span the two run medians. The contention CPU value is approximate. The study summary gives no normal CPU time.',
      },
      after: 'Both slow runs took about twice as long. Under contention the compiler used roughly 406 ms of CPU time and spent much of the remaining time waiting. With twice the input it spent almost the entire interval executing.',
    },
    {
      heading: 'Testing the hypothesis',
      supplement: {
        label: 'Saved CLI report from a separate controlled run',
        text: 'This excerpt shows how the command-line tool recorded its initial suspicion and the outcome of a guarded check. These timings belong to a different workload from the compilation study.',
        excerpt: "Slowdown: yes (67.32%)\nBaseline: 147.76 ms\nCurrent: 247.24 ms\nPreliminary hypothesis: Stable target CPU work, increased wall latency and overlapping CPU activity suggest competition; intervention is needed\n...\nPerformance improved: yes, 40.53% measured change\nSafe resume: True\nFinal conclusion: verified\nVerification: supported",
      },
      paragraphs: ['We held the input fixed and paused only the background worker we owned. If that worker was delaying the compiler, the compile time should fall when we paused it and rise again when we resumed it.'],
      sequence: {
        label: 'Compilation time', unit: 'ms', max: 1000,
        values: [['Worker active', 858], ['Paused', 421], ['Resumed', 837]],
      },
      after: 'The slowdown returned with the worker. That reversal gave us stronger evidence than a snapshot of CPU usage. We verified safe resumption in all eight guarded interventions across the study and its control checks. These were separately authorized experiments outside the desktop investigator.',
    },
    {
      heading: 'What the investigator missed',
      paragraphs: [
        'The investigator completed all 12 investigations and detected all six deliberately induced slowdowns. It produced no supported causal diagnosis for any of those six cases.',
        'We could compare CPU time and input size for a single compile. The investigator saw task durations alongside CPU counters for a whole capture window. It lacked a matched comparison of work and CPU time per operation, and it never saw our pause and resume records.',
        'On November 20 we tested the revised evidence path in a separate set of ten investigations. Task evidence reached the local model in all ten. Only five reports passed validation, and none of the four positive cases produced a supported diagnosis. Fixing the missing measurements still left a reasoning problem.',
      ],
      supplement: { label: 'Earlier development benchmark · November 17', image: 3,
        text: 'On 12 frozen development cases, the CPU-only heuristic identified five causes correctly. Deterministic rules identified all 12. Those cases helped us develop the approach before we tested it on real compilation work.' },
    },
    {
      heading: 'What I learned',
      paragraphs: ['The most useful question I learned to ask was whether I could reproduce a claim from the measurements the investigator actually received. I could explain the compiler slowdown because I had a record of the work, CPU time and controlled reversal. The model had a different view. I now evaluate detection and explanation separately, and leave the cause open when the evidence cannot distinguish two plausible answers.'],
    },
  ],
  links: [{
    name: 'RootOut-dev', href: 'https://github.com/tanishupretiv2/RootOut-dev',
    description: 'Windows application source, measurement tools, documentation and experimental records.',
    access: 'Private repository · Access required', github: true,
  }],
};
