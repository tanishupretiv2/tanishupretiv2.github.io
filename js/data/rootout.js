const ROOTOUT_STUDY = {
  description: 'Investigating why Windows applications slow down.',
  context: 'Graduate engineering team project · University of Toronto',
  collaborator: 'Alex McRae',
  intro: 'When a Windows application stalled, I often had to switch to Task Manager just as the symptom disappeared. Alex and I built RootOut so I could start an investigation from the system tray or press Ctrl+Alt+R while the affected application was still in front of me. I wanted to know whether it had more work to do or was waiting for CPU time.',
  fullWidthLead: true,
  technologies: ['Python', 'PowerShell', 'PySide6', 'OpenAI API', 'Ollama', 'ETW', 'PresentMon', 'psutil'],
  skills: ['Windows systems programming', 'Performance profiling', 'System telemetry', 'Experimental design', 'LLM integration', 'Model evaluation', 'Desktop application development'],
  images: [
    {
      src: 'assets/projects/rootout/main.png', width: 2460, height: 1620,
      alt: 'RootOut desktop window with the foreground shortcut and investigation controls',
      caption: 'RootOut at startup. This offline view has background monitoring and shortcut registration disabled.',
    },
    {
      src: 'assets/projects/rootout/options.png', width: 2460, height: 2130,
      alt: 'Measurement options with instrumented task completion selected',
      caption: 'Choosing a task to time in the desktop test fixture. No live investigation was running.',
    },
    {
      src: 'assets/projects/rootout/report.png', width: 3126, height: 1128,
      alt: 'Completed VS Code report. All 20 window probes succeeded with a median response of 0.08 ms. Without a baseline, the report could not establish a cause.',
      caption: 'Saved VS Code investigation. All 20 window probes succeeded, but they could not explain a delay in typing or rendering.',
    },
    {
      src: 'assets/projects/rootout/research-results.png', width: 2210, height: 816,
      alt: 'Earlier development benchmark comparing measured delays and five methods on twelve frozen cases',
      caption: 'November 17 · Development dataset only. The predictions reuse the same 12 cases. They do not measure accuracy on new applications.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I built the PySide6 desktop application, the background CPU monitor and parts of the diagnostic pipeline. I connected the global shortcut to the foreground application and kept up to two minutes of recent CPU activity so the report could include events leading up to the slowdown.',
        'I connected the optional AI investigator to a limited set of read-only checks. Once enabled for a session, it can request measurements and propose explanations through OpenAI or Ollama. It cannot pause applications.',
      ],
    },
    {
      heading: 'How we measured a slowdown',
      image: 1, fullWidth: true,
      paragraphs: [
        'A window can still answer messages while a compile takes twice as long. We chose the measurement to match the symptom. We timed window replies, used PresentMon for frame intervals and instrumented individual tasks to measure completion time.',
        'We compared those measurements with process activity. Optional ETW scheduling traces required Windows permissions we didn’t have during the compilation study.',
      ],
      steps: ['Capture app', 'Measure a task', 'Collect telemetry', 'Compare evidence', 'Optional AI review', 'Report findings'],
      followingImage: 2,
    },
    {
      heading: 'Validating the Windows application',
      paragraphs: [
        'Our automated suite passed 295 tests and skipped two opt-in provider tests. The Windows desktop suite passed all 15 tests. In a native tray test, we verified that the app could start an investigation, save evidence, cancel a capture and release the shortcut on exit.',
        'Since the monitor runs while I work, I wanted to know how much CPU time it took for itself. During a 125-second idle monitoring experiment, RootOut averaged about 0.0948% of total CPU capacity on a machine with 12 logical processors.',
      ],
    },
    {
      heading: 'Two slowdowns, two different causes',
      kicker: 'November 19 · Controlled compilation study',
      paragraphs: [
        'We pinned a Python compiler to one logical CPU and timed it compiling 132 real source files. We then ran a competing process on the same CPU. In a separate condition we doubled the input to 264 files.',
      ],
      comparison: {
        approximate: { 'CPU contention · 132 files': 'Compiler CPU time' },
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
      heading: 'What the investigator could establish',
      paragraphs: [
        'The investigator detected all six induced slowdowns across 12 runs on November 19. It saw CPU activity over a whole capture window. We needed the compiler’s CPU time per task, input size and the separate pause and resume test to distinguish the causes. The investigator alone established none of the six.',
        'We added task measurements to ten follow-up investigations on November 20. Five reports passed validation, but the local model still couldn’t establish the cause in any of the four known slowdowns.',
      ],
      supplement: { label: 'Earlier development benchmark · November 17', image: 3,
        text: 'On 12 frozen development cases, the CPU-only heuristic identified five causes correctly. Deterministic rules identified all 12. Those cases helped us develop the approach before we tested it on real compilation work.' },
    },
    {
      heading: 'What I learned',
      paragraphs: ['I could explain the compiler slowdown only after comparing the same work with the competing process active, paused and running again. CPU utilization alone couldn’t establish causation. I now evaluate whether a tool detected a slowdown separately from whether its evidence supports the explanation.'],
    },
  ],
  links: [{
    name: 'View source on GitHub', href: 'https://github.com/tanishupretiv2/RootOut-dev',
    description: 'Windows application source, measurement tools, documentation and experimental records.',
    access: 'Private repository · Access required', github: true,
  }],
};
