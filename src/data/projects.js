// ============================================================
//  EDIT THIS FILE - your projects.
//  category is used by the filter buttons (they are made
//  automatically from the categories you use here).
//  Leave liveUrl / repoUrl as '' if a project has no link.
//  To add a project: copy a whole { ... } block, give it a new
//  unique id, and fill it in.
// ============================================================

export const projects = [
  {
    id: 'pet-blog',
    title: 'Pet Blog Site',
    category: 'Web',
    description: 'A multi-page blog about pets with an About page, a sidebar advertisement.',
    details:
      'A WebProg activity where I designed and coded a pet blog from scratch. It has an opening page, a blog page and an About page.',
    features: ['Multi-page layout', 'Sidebar advertisement', 'Maroon and bisque color theme'],
    tags: ['HTML', 'CSS']
  },
  {
    id: 'jamnook',
    title: 'JamNook',
    category: 'UI/UX',
    description: 'A Figma design that I converted into a responsive website using HTML, CSS and Bootstrap.',
    details:
      'Started as a Figma design for a school project, then rebuilt as a working website. I turned the design into reusable Bootstrap components while keeping the look of the original.',
    features: ['Designed in Figma first', 'At least 7 reusable components', 'Responsive Bootstrap layout'],
    tags: ['Figma', 'HTML', 'CSS', 'JavaScript', 'Bootstrap']
  },
  {
    id: 'expense-tracker',
    title: 'Mini Expense Tracker',
    category: 'Web',
    description: 'A small JavaScript app for adding and tracking expenses.',
    details:
      'A WebProg JavaScript activity. It uses DOM manipulation and event handling to add expenses and keep the total up to date.',
    features: ['Add and list expenses', 'Live total', 'Built with plain JavaScript'],
    tags: ['HTML', 'CSS', 'JavaScript']
  },
  {
    id: 'flutter-activities',
    title: 'Flutter Scaffold Activities',
    category: 'Mobile',
    description: 'Mobile programming class activities on Flutter containers and the Scaffold layout.',
    details:
      'Class activities from my mobile programming course where I practiced building screens with Flutter widgets such as Container and Scaffold.',
    features: ['Container styling', 'Scaffold app structure', 'Runs on the web and mobile'],
    tags: ['Flutter', 'Dart']
  },
  {
    id: 'portfolio-spa',
    title: 'Personal Portfolio (SPA)',
    category: 'Web',
    description: 'This website: a single page application built with React, Vite and Tailwind CSS.',
    details:
      'My midterm project. It uses reusable components, data stored in arrays and rendered with map(), a dark/light mode that is remembered, a project filter and a contact form with validation.',
    features: ['Dark / light mode with localStorage', 'Project filter, search and details modal', 'Live data from the GitHub API'],
    tags: ['React', 'Vite', 'Tailwind CSS']
  },
]
