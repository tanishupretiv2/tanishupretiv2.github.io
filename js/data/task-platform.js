const TASK_PLATFORM_STUDY = {
  description: 'A shared task board with real-time updates and an approval workflow.',
  context: 'ECE1779 · Cloud Computing · University of Toronto',
  collaborator: 'Rajevan Logarajah and Selim Akef',
  intro: 'We built a shared task board where members could request changes and administrators could review them. Everyone needed to see approved changes as they happened, even when several people were working on the same board.',

  technologies: [
    'React',
    'Node.js',
    'Express',
    'PostgreSQL',
    'WebSockets',
    'JWT',
    'Docker',
    'Docker Swarm',
    'DigitalOcean',
  ],

  skills: [
    'Full-stack development',
    'REST APIs',
    'Role-based access control',
    'Workflow design',
    'Database search',
    'Integration testing',
  ],

  fullWidthLead: true,

  images: [
    {
      src: 'assets/projects/task-platform/search-task.png',
      width: 856,
      height: 300,
      alt: 'Task board showing keyword and assignee search above three task status columns',
      caption: 'Search by task name, description or assignee without leaving the board.',
    },
    {
      src: 'assets/projects/task-platform/create-task.png',
      width: 367,
      maxWidth: 460,
      height: 244,
      alt: 'Request New Task dialog with title, description and submit button',
      caption: 'A member submits a request to create a task.',
    },
    {
      src: 'assets/projects/task-platform/admin-dashboard.png',
      width: 597,
      maxWidth: 640,
      height: 946,
      alt: 'Administrator dashboard with monitoring overview, pending approvals and task columns',
      caption: 'The administrator reviews pending requests from the dashboard.',
    },
  ],

  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I designed the task creation form and implemented approval requests for creating and deleting tasks. I also built keyword and assignee search, helped test and debug the integrated application and wrote the project documentation.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Building the approval workflow',
      paragraphs: [
        'I kept pending requests separate from the tasks on the board. My request logic fed the administrator dashboard, where an administrator could review the proposed change before it reached other users.',
        'For an approved request, we saved the change in PostgreSQL and notified connected clients over WebSockets. Members could see the updated board without refreshing the page.',
      ],
      steps: ['Submit request', 'Review request', 'If approved, save changes', 'Notify connected clients'],
      after: 'Rejecting a request ends the workflow at review and leaves the board unchanged.',
      followingImage: 2,
    },
    {
      heading: 'Deploying the application',
      paragraphs: [
        'We moved from Docker Compose on our laptops to Docker Swarm on DigitalOcean. We ran two React frontend replicas and two Express backend replicas with persistent PostgreSQL storage.',
        'We checked authentication, task updates and WebSocket notifications across clients. We also restarted a container and checked that saved tasks were still there.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'I learned to follow a request past the button click. A member can submit a deletion successfully and still expect to see the task until approval. Checking the pending request, the stored task and the second client’s screen separately helped me narrow down where an update went wrong.',
      ],
    },
  ],
  links: [{
    name: 'View source on GitHub',
    href: 'https://github.com/navejar/Task-management-platform-project',
    description: 'React task board, Express API, PostgreSQL storage, WebSocket updates and Docker Swarm deployment.',
    github: true,
  }, {
    name: 'Watch the demo',
    href: 'https://www.youtube.com/watch?v=rQsRGsmQevs',
  }],
};
