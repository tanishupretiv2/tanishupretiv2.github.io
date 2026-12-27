const WORKDAY_COURSE_DATA_EXTRACTOR_STUDY = {
  description: 'Simplifying course scheduling for UBC students following the transition to Workday.',
  context: 'Independent project · Published Chrome extension',
  intro: 'When UBC moved from the Student Service Centre (SSC) to Workday in 2024, I struggled to manage my class schedule in the new system. Other students were running into the same problem. I built a Chrome extension to export a timetable directly into a personal calendar. By December 2026, the Chrome Web Store had recorded 4,188 installs.',
  technologies: ['JavaScript', 'Chrome Extensions', 'Manifest V3', 'DOM manipulation', 'iCalendar', 'Tampermonkey'],
  skills: ['Browser automation', 'Web scraping', 'DOM parsing', 'Data transformation', 'Date and time handling', 'Browser extension development', 'Product publishing'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/workday-course-data-extractor/thumbnail.png', width: 840, height: 420,
      alt: 'UBC Workday class registration page with the Download Calendar option selected',
      caption: 'The calendar export option added to the Workday registration page.',
    },
    {
      src: 'assets/projects/workday-course-data-extractor/workday-export.png', width: 1280, height: 636,
      alt: 'Original UBC Workday registration and courses page showing the added calendar download option',
      caption: 'Students can download their schedule directly from the Current Classes menu.',
    },
    {
      src: 'assets/projects/workday-course-data-extractor/calendar-import.png', width: 1280, height: 630,
      alt: 'September 2024 Google Calendar populated with UBC engineering class events',
      caption: 'My September 2024 class schedule after importing the generated calendar file into Google Calendar.',
    },
    {
      src: 'assets/projects/workday-course-data-extractor/weekly-users.png', width: 1280, height: 590,
      alt: 'Chrome Web Store weekly users from September 2024 through December 2026, peaking at 1081',
      caption: 'Weekly users peaked at 1,081 in October 2026. The Chrome Web Store reported 992 weekly users on December 24, 2026.',
    },
    {
      src: 'assets/projects/workday-course-data-extractor/store-impressions.webp', width: 745, height: 388,
      alt: 'Chrome Web Store developer dashboard showing 25.9 thousand impressions',
      caption: '25.9K impressions across the Chrome Web Store.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I built the first version as a Tampermonkey userscript. My JavaScript parsed course titles, class types, locations, meeting days and times from the Workday page and converted them into structured records for calendar events.',
        'I added a Download Calendar option to the Current Classes menu, packaged the script as a Chrome extension and handled the Chrome Web Store submission and subsequent updates.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Getting the schedule right',
      paragraphs: [
        'A lecture might repeat every Monday and Wednesday while a lab runs on alternating weeks. I needed the calendar export to respect those patterns rather than simply repeat every class until the end of term.',
        'I used each class’s date range and meeting pattern to generate events for the dates it actually met. I exported those events as an iCalendar (.ics) file that students could import into Google Calendar, Outlook and other compatible calendar applications.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Results',
      paragraphs: [
        'I published the extension for both UBC campuses in September 2024. By December 2026, the listing had received 6,022 page views. Students continued using the extension more than two years after launch, with a peak in weekly use in October 2026.',
      ],
      image: 3,
      fullWidth: true,
      sequence: {
        label: 'Chrome Web Store · December 2026',
        values: [
          ['Total recorded installs', '4,188'],
          ['Peak weekly users', '1,081'],
          ['Store impressions', '25.9K'],
        ],
      },
      supplement: { label: 'View store impressions', image: 4 },
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The hardest part was not writing the download button. It was handling all the ways a course schedule could be represented without introducing incorrect events. I learned how to work with a changing web interface, translate irregular data into a standard file format and package a browser extension for distribution.',
        'Publishing also gave me a different perspective on development. Instead of finishing a script that worked for my own schedule, I needed something that other students could install and use without knowing anything about the underlying code.',
      ],
    },
  ],
  primaryLink: {
    name: 'Install on Chrome',
    href: 'https://chromewebstore.google.com/detail/ubc-workday-calendar-gene/olpfepgalihmdoaejojhonladmafecgl',
    description: 'UBC Workday Calendar Generator on the Chrome Web Store.',
  },
};
