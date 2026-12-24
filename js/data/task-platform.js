const TASK_PLATFORM_STUDY = {
  description: 'A shared task board with real-time updates and an approval workflow.',
  context: 'ECE1779 · Cloud Computing · University of Toronto',
  collaborator: 'Rajevan Logarajah and Selim Akef',
  intro: 'We wanted a task board where everyone could see changes as they happened, but not everyone could create or delete tasks without approval. I worked on the part that connected those two requirements: the task request workflow, deletion and search.',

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
      height: 244,
      alt: 'Request New Task dialog with title, description and submit button',
      caption: 'A member submits a request to create a task.',
    },
    {
      src: 'assets/projects/task-platform/admin-dashboard.png',
      width: 597,
      height: 946,
      alt: 'Administrator dashboard with monitoring overview, pending approvals and task columns',
      caption: 'The administrator reviews pending requests from the dashboard.',
    },
  ],

  sections: [
    {
      heading: 'What I built',
      paragraphs: [
        'I designed the task creation form and implemented the logic behind creation and deletion requests. Instead of immediately changing the board whenever a member clicked a button, the application routes the requested action through an administrator for approval.',
        'I also developed search by keyword and assignee, so users could find relevant tasks without scrolling through every column. Alongside implementation, I helped test and debug the integration and wrote the project documentation.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'A request is not a task',
      paragraphs: [
        'The interesting part of the approval flow was separating what a member wanted to do from what an administrator had authorized. A pending request had to remain distinct from the actual task until it was reviewed. My request logic connected to Selim\'s administrator dashboard, where an administrator could approve or reject it.',
        'Once the action was approved, the resulting task state was stored in PostgreSQL and updates were sent to connected clients. Users could then see and manage tasks across the To Do, In Progress and Done columns.',
      ],
      image: 2,
      fullWidth: true,
      steps: [
        'Submit request',
        'Review request',
        'Approve or reject',
        'Save task changes',
        'Notify connected clients',
      ],
    },
    {
      heading: 'Taking it beyond localhost',
      paragraphs: [
        'We built the application with React, Express, PostgreSQL and WebSockets. Rajevan handled most of the cloud infrastructure, including the Docker deployment, persistence, monitoring, backups and CI/CD. This let me focus on the task features while working with the team to integrate and test them.',
        'The deployed Docker Swarm stack configured two frontend replicas and two backend replicas with a persistent PostgreSQL service. We checked task updates, authentication, WebSocket behaviour, and whether data survived a container restart.',
      ],
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'Working on approvals changed how I think about a seemingly simple feature. A create or delete button is only the start of the workflow. The request must be authorized, the resulting change must be saved correctly, and everyone looking at the board must see the new state.',
        'The move from Docker Compose on our laptops to a deployed Swarm stack also made integration more tangible. A feature can work locally and still behave differently when its database, API and frontend run as separate services. I learned to consider the whole path through the application when debugging an individual feature.',
      ],
    },
  ],

  links: [
    {
      name: 'View source on GitHub',
      href: 'https://github.com/navejar/Task-management-platform-project',
      description: 'React application, Express API and Docker deployment.',
      github: true,
    },
    {
      name: 'Watch the demo',
      href: 'https://www.youtube.com/watch?v=rQsRGsmQevs',
      github: false,
    },
  ],
};