import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { Experience } from '../models/experience.model';
import { SkillCategory } from '../models/skill.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private readonly projects: Project[] = [
    {
      id: 'kinexops',
      name: 'KinexOps',
      category: 'Field Operations & HSE Management Platform',
      tagline: 'Track field workers, tasks and safety compliance in real time.',
      description:
        'A full stack mobile and web platform for tracking field workers, tasks and real-time operations across sites, built with .NET MAUI, ASP.NET Core and Angular.',
      technologies: ['.NET MAUI', 'ASP.NET Core', 'Angular', 'SQL Server', 'REST APIs'],
      image: 'assets/projects/fieldops/screen-1.png',
      galleryImages: [
        'assets/projects/fieldops/screen-2.png',
        'assets/projects/kinexops/screen-1.png'
      ],
      orientation: 'landscape',
      featured: true,
      filterTags: ['Web', 'Mobile', 'Backend'],
      caseStudyRoute: '/projects/kinexops',
      problem:
        'Coordinating field workers, tasks and safety compliance across sites is difficult without a shared, real-time source of truth between office and field.',
      solution:
        'KinexOps was designed and built end-to-end — a mobile app for field workers, backend APIs, and a web dashboard for administrators to monitor operations, safety compliance and analytics.',
      keyFeatures: [
        'Field worker and task tracking across sites',
        'HSE workflows: permit-to-work (PTW), incident reporting and safety tracking',
        'GPS/location integration for visibility and coordination',
        'Admin dashboard for operations, compliance and analytics'
      ],
      architectureSteps: ['.NET MAUI Mobile App', 'ASP.NET Core API', 'SQL Server', 'Angular Admin Dashboard'],
      challenges: [
        { title: 'End-to-end system design', description: 'Designing and building the mobile app, backend APIs and web dashboard as one coherent system.' },
        { title: 'HSE workflow modeling', description: 'Structuring permit-to-work and incident-reporting workflows to match real safety compliance requirements.' },
        { title: 'Location tracking', description: 'Integrating GPS/location features for real-time visibility across field sites.' }
      ]

    },
    {
      id: 'trexa',
      name: 'Trexa',
      category: 'Social-First Commerce Platform',
      tagline: 'Content, messaging and marketplace features in one social-first app.',
      description:
        'A full stack social commerce application combining content creation, real-time messaging and marketplace features — where commerce is integrated naturally into user activity rather than bolted on.',
      technologies: ['.NET MAUI', 'ASP.NET Core', 'SQL Server', 'REST APIs'],
      image: 'assets/projects/trexa/screen-2.jpeg',
      galleryImages: [
        'assets/projects/trexa/screen-2.jpeg',
        'assets/projects/trexa/screen-1.jpeg'
      ],
      orientation: 'portrait',
      featured: true,
      filterTags: ['Mobile', 'Backend', 'SaaS'],
      caseStudyRoute: '/projects/trexa',
      problem:
        'Most platforms separate social content from shopping, creating friction between discovering a product and buying it.',
      solution:
        'Trexa lets users create content the way they would on TikTok or Instagram, while a dedicated marketplace and live shopping functionality let them buy and sell without leaving the platform.',
      keyFeatures: [
        'Content creation feed, similar to TikTok/Instagram',
        'Real-time messaging system',
        'Live shopping functionality for selling during live sessions',
        'Dedicated marketplace alongside the social feed',
        'Backend APIs handling user interaction, content and transactions'
      ],
      architectureSteps: ['.NET MAUI Mobile App', 'ASP.NET Core API', 'SQL Server'],
      challenges: [
        { title: 'Social-first architecture', description: 'Structuring the app so commerce feels native to the social experience instead of a separate add-on.' },
        { title: 'Real-time messaging', description: 'Building a messaging system that performs like the social apps users already expect.' },
        { title: 'Live shopping', description: 'Supporting live-session selling alongside a standard marketplace flow.' }
      ]
    },
    {
      id: 'shopsavant',
      name: 'ShopSavant',
      category: 'E-Commerce Platform',
      tagline: 'A full stack marketplace with product tracking and analytics.',
      description:
        'A full stack e-commerce marketplace built with Angular and .NET, with product tracking, analytics and optimized backend services.',
      technologies: ['Angular', '.NET', 'SQL Server'],
      image: 'assets/projects/shopsavant/screen-1.png',
      galleryImages: [
        'assets/projects/shopsavant/screen-2.jpeg',
        'assets/projects/shopsavant/screen-1.jpeg'
      ],
      orientation: 'landscape',
      featured: false,
      filterTags: ['Web', 'Backend', 'SaaS'],
      caseStudyRoute: '/projects/shopsavant',
      keyFeatures: [
        'Full stack marketplace built with Angular and .NET',
        'Product tracking and analytics',
        'Optimized database queries and improved performance'
      ],
      architectureSteps: ['Angular Web Application', '.NET API', 'SQL Server']
    },
    {
      id: 'palmtutor',
      name: 'PalmTutor',
      category: 'Global E-Learning Platform',
      tagline: 'Live virtual classrooms and structured courses for students worldwide.',
      description:
        'A full stack e-learning platform, in the spirit of Udemy and Codecademy, offering live virtual classrooms, tiered courses and progress tracking for students across subjects like GMAT/SAT prep, Mathematics, Physics, Chemistry, Biology and Languages.',
      technologies: ['Angular', '.NET', 'SQL Server', 'REST APIs'],
      image: 'assets/projects/palmtutor/screen-1.png',
      galleryImages: [
        'assets/projects/palmtutor/screen-2.png',
        'assets/projects/palmtutor/screen-1.png'
      ],
      orientation: 'landscape',
      featured: false,
      filterTags: ['Web', 'Backend', 'SaaS'],
      caseStudyRoute: '/projects/palmtutor',
      problem:
        'Students worldwide need structured, leveled access to quality tutoring across a wide range of subjects, while teachers need a vetted platform to host live classes, manage curricula and get paid securely.',
      solution:
        'PalmTutor gives students a dashboard to browse and enroll in courses split into beginner, intermediate and advanced levels, track lesson progress and quiz performance, and join live virtual classes, while teachers are onboarded through a virtual interview process, rated by students, and can be delisted if they fall short of expectations.',
      keyFeatures: [
        'Student dashboard with enrolled courses, learning progress and quiz performance tracking',
        'Courses segmented into Beginner, Mid and Final levels per subject',
        'Teacher onboarding via virtual interview, with student ratings and one-click delisting',
        'Live virtual classrooms with a virtual whiteboard and slide presentation support',
        'Support for hosting multiple simultaneous scheduled classes',
        'Curriculum upload and management across subjects and topics',
        'Secure payment gateway for course enrollment with adjustable subject pricing'
      ],
      architectureSteps: ['Angular Web Application', '.NET API', 'SQL Server'],
      challenges: [
        { title: 'Leveled course structure', description: 'Segmenting every subject into beginner, mid and final tiers so students register at the right mastery level.' },
        { title: 'Teacher vetting workflow', description: 'Building an interview-to-onboarding pipeline with student assessments and delisting controls.' },
        { title: 'Concurrent live classes', description: 'Supporting an unlimited number of simultaneously scheduled virtual classes without performance bottlenecks.' }
      ]
    },
    {
      id: 'quickinvoice',
      name: 'QuickInvoice',
      category: 'Invoice Generator',
      tagline: 'A simple, fast invoicing tool for small businesses and freelancers.',
      description:
        'A simple and fast invoice generation system focused on usability for small businesses and freelancers.',
      technologies: ['Angular', '.NET'],
      image: 'assets/projects/quickinvoice/screen-1.png',
      galleryImages: [
        'assets/projects/quickinvoice/screen-2.jpeg',
        'assets/projects/quickinvoice/screen-1.jpeg'
      ],
      orientation: 'landscape',
      featured: false,
      filterTags: ['Web'],
      caseStudyRoute: '/projects/quickinvoice',
      keyFeatures: [
        'Fast invoice generation workflow',
        'Designed for usability by non-technical users'
      ]
    },
    {
      id: 'transittrail',
      name: 'TransitTrail',
      category: 'Transport Platform',
      tagline: 'Route planning and booking, end to end.',
      description:
        'A transport platform with route planning and a booking system, including backend services and a user-facing interface.',
      technologies: ['Angular', '.NET'],
      image: 'assets/projects/transittrail/screen-1.png',
      galleryImages: [
        'assets/projects/transittrail/screen-2.png',
        'assets/projects/transittrail/screen-1.png'
      ],
      orientation: 'landscape',
      featured: false,
      filterTags: ['Web', 'Backend'],
      caseStudyRoute: '/projects/transittrail',
      keyFeatures: [
        'Route planning system',
        'Booking system with backend services'
      ]
    }
  ];

  private readonly experiences: Experience[] = [
    {
      company: 'Tov Technologies Ltd',
      role: 'Software Engineer (.NET / Angular)',
      startDate: '2023',
      description: 'Building and maintaining full stack applications end to end, from planning to deployment.',
      responsibilities: [
        'Built and maintained full stack applications using Angular, C#, .NET 6+, and SQL Server',
        'Designed and implemented REST APIs powering frontend and mobile applications',
        'Handled database design, query optimization and performance tuning',
        'Integrated secure payment systems and external services',
        'Worked across the full development cycle — from planning to deployment',
        'Mentored junior developers and contributed to architectural decisions'
      ],
      technologies: ['Angular', 'C#', '.NET 6+', 'SQL Server', 'REST APIs']
    },
    {
      company: 'Freelance',
      role: 'Full Stack Developer',
      startDate: '2021',
      description: 'Designing and building complete applications for clients across different industries.',
      responsibilities: [
        'Designed and built complete applications (frontend, backend and database) for clients',
        'Developed scalable APIs and structured backend systems using .NET',
        'Built responsive Angular frontends with a focus on usability and performance',
        'Delivered production-ready solutions across different industries'
      ],
      technologies: ['Angular', '.NET', 'SQL Server']
    },
    {
      company: 'Maxfront Technologies',
      role: 'Junior Software Engineer (Intern)',
      startDate: '2021',
      endDate: '2022',
      description: 'Supporting frontend and backend development while gaining hands-on experience with real applications.',
      responsibilities: [
        'Supported both frontend and backend development using Angular and .NET Core',
        'Assisted with debugging, testing and database design',
        'Gained hands-on experience building and maintaining real applications'
      ],
      technologies: ['Angular', '.NET Core']
    }
  ];

  private readonly skillCategories: SkillCategory[] = [
    { title: 'Frontend', skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'] },
    { title: 'Backend', skills: ['C#', '.NET 6+', 'ASP.NET Core', 'REST API Design'] },
    { title: 'Mobile', skills: ['.NET MAUI'] },
    { title: 'Database', skills: ['SQL Server'] },
    { title: 'Tools', skills: ['Git', 'GitHub'] },
    { title: 'Other', skills: ['Payment Integration', 'System Design', 'UI/UX', 'Agile Development', 'HSE Systems', 'Permit-to-Work (PTW)', 'Field Operations Tracking'] }
  ];

  getProjects(): Project[] {
    return this.projects;
  }

  getFeaturedProjects(): Project[] {
    return this.projects.filter(p => p.featured);
  }

  getProjectById(id: string): Project | undefined {
    return this.projects.find(p => p.id === id);
  }

  getExperiences(): Experience[] {
    return this.experiences;
  }

  getSkillCategories(): SkillCategory[] {
    return this.skillCategories;
  }
}