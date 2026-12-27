// Work experience, education, contact details and credentials.

const EMAIL = 'tanishupreti@gmail.com';

const RESUME_PDF = 'assets/Tanish_Upreti_Resume.pdf';

const WORK_EXPERIENCE = [
  {
    role: 'Computer/Electrical Engineer Co-op',
    team: 'Protection & Control',
    when: 'May – Aug 2024',
    location: 'Vancouver, BC',
    bullets: [
      'Modernized an internal VB.NET engineering application, improving its interface, security and data validation while accelerating workflows by approximately 30%.',
      'Improved database access performance by approximately 40% by migrating legacy ADODB connectivity to SQL Server queries.',
      'Developed automated data extraction and secure export tools supporting online and offline field operations.',
      'Incorporated stakeholder feedback and produced technical documentation to support application maintenance.',
    ],
    tools: ['VB.NET', 'SQL Server', 'Microsoft Access', 'Visual Studio', 'Process Automation', 'Protection & Control'],
  },
  {
    role: 'Electrical Engineering Intern',
    team: 'Distribution Asset & Planning Strategies',
    when: 'May – Aug 2023',
    location: 'Vancouver, BC',
    bullets: [
      'Evaluated costs for 75+ distribution infrastructure projects valued between CAD $100,000 and $5 million, including overhead and underground reconductoring studies. Assessed risks for 50+ projects using SPOT.',
      'Developed Python-based feeder-switch detection algorithms using DBSCAN, K-Means and moving averages, with an interactive feeder selection and plotting interface.',
      'Analyzed 300,000+ feeder reliability data points using Dash and integrated CYME load distribution simulation results into Tableau dashboards.',
      'Evaluated Level 1, Level 2 and DC fast charging characteristics using 109,000+ ICBC electric vehicle records.',
      'Conducted voltage rise and net metering studies using SAP and DAD GIS, and developed Excel-based CSA compliance tools for solar installations.',
      'Mapped voltage regulators, reclosers and electrical vaults using NAD83 coordinate transformations, Google Maps and Google Earth. Evaluated underground duct bank usage and dimensions.',
    ],
    tools: ['Python', 'CYME', 'Power Distribution', 'Asset Planning', 'DBSCAN', 'K-Means', 'Dash', 'Tableau', 'SPOT', 'SAP', 'GIS'],
  },
];

const EDUCATION = [
  ['University of Toronto', 'MEng', 'Electrical and Computer Engineering', '2025–2027 (expected)'],
  ['University of British Columbia', 'BASc', 'Electrical Engineering', '2021–2025'],
];

const LEADERSHIP = [
  ['Academic Director', 'Engineering Society at UBC', '2022–2023', 'M2 9l10-5 10 5-10 5L2 9zM6 11v6q6 5 12 0v-6M22 9v7'],
  ['Electrical Engineering Representative', 'Professional Activities Fund Committee, UBC', '2023–2024', 'M2 12h4l3-8 5 16 3-8h5'],
  ['Warrant Officer', 'Royal Canadian Army Cadets', '2016–2021', 'M12 3l8 3v6q0 6-8 10-8-4-8-10V6l8-3zM8 12l4-3 4 3M8 16l4-3 4 3'],
];

const CONTACT_LINKS = [
  ['Email', EMAIL, 'mailto:' + EMAIL, 'M3 6h18v12H3zM3 7l9 7 9-7'],
  ['GitHub', 'tanishupretiv2', 'https://github.com/tanishupretiv2', 'M9 22v-3.5c-3 .9-4.5-.4-5-2M15 22v-4a3 3 0 0 0-.9-2.3c3.3-.4 6.4-1.6 6.4-7a5 5 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.6s-1.2-.4-4 1.5a14 14 0 0 0-6 0C6.2 1.2 5 1.6 5 1.6a4.7 4.7 0 0 0-.1 3.6A5 5 0 0 0 3.5 9c0 5.1 3.1 6.3 6.4 6.7A3 3 0 0 0 9 18'],
  [
    'LinkedIn',
    'in/tanishupreti',
    'https://www.linkedin.com/in/tanishupreti/',
    'M3 9h3v12H3zM3 4.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10 9h3v1.6c3-3.7 8-2 8 3V21h-3v-6.5c0-3.3-5-3.3-5 0V21h-3z',
  ],
  ['Resume', 'View the PDF', null, 'M7 3h7l4 4v14H7zM14 3v5h4M10 13h5M10 17h5'],
];

const CERTIFICATIONS = [
  [
    'Emotional intelligence',
    'U of T ISTEP workshop',
    'Oct 2026',
    'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z',
  ],
  [
    'OpenCV',
    'UBC',
    '2026',
    'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  ],
  ['Startup Sprint Program', 'UBC', '2025', 'M13 2L4 14h6l-1 8 9-12h-6z'],
];
