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
      id: 'payguard',
      name: 'PayGuard',
      category: 'Digital Payment Transaction Monitoring System',
      tagline: 'Monitor digital payments, flag risky transactions and explain why.',
      description:
        'A transaction-monitoring application that pairs an administrator dashboard and risk-review workflows with Python machine-learning models for anomaly detection, built with Angular, ASP.NET Core and a FastAPI ML service.',
      technologies: ['Angular', 'ASP.NET Core', 'C#', 'SQL Server', 'Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'SHAP'],
      image: 'assets/projects/payguard/screen-1.png',
      orientation: 'landscape',
      featured: true,
      filterTags: ['Web', 'Backend', 'ML'],
      caseStudyRoute: '/projects/payguard',
      notice:
        'Model results shown for PayGuard are experimental evaluation results. They are not claims of real-world performance, and ML assessments are kept separate from rule-based risk scores.',
      problem:
        'Payment teams need to spot unusual transactions quickly, but raw model scores are hard to trust unless reviewers can see why a transaction was flagged and how it compares to rule-based checks.',
      solution:
        'PayGuard gives administrators a secure dashboard to manage transactions and review risk, backed by a hybrid ML approach (Isolation Forest for anomaly detection and XGBoost for supervised classification) with SHAP explainability to support interpretation of model outputs.',
      keyFeatures: [
        'Administrator authentication and dashboard analytics',
        'Transaction management and risk-review workflows',
        'Hybrid ML approach: Isolation Forest anomaly detection plus XGBoost classification',
        'Transaction feature engineering to support model inputs',
        'SHAP explainability to interpret model outputs',
        'ML assessments kept distinct from rule-based risk scores',
        'Model evaluation using precision, recall, F1-score, ROC-AUC and false-positive rate'
      ],
      architectureSteps: ['Angular Admin Dashboard', 'ASP.NET Core API', 'FastAPI ML Service (Python)', 'SQL Server'],
      challenges: [
        { title: 'Hybrid modelling', description: 'Combining unsupervised anomaly detection with supervised classification into one coherent risk-assessment approach.' },
        { title: 'Explainability', description: 'Using SHAP so reviewers can interpret why a transaction was flagged instead of trusting a bare score.' },
        { title: 'Honest evaluation', description: 'Measuring models with precision, recall, F1, ROC-AUC and false-positive rate while clearly separating experimental results from real-world performance.' }
      ]
    },
    {
      id: 'kinexops',
      name: 'KinexOps',
      category: 'Field Operations & HSE Management Platform',
      tagline: 'Track field workers, tasks and safety compliance in real time.',
      description:
        'A field operations management platform with a web dashboard, mobile application and APIs for field-worker coordination, task allocation and operational activity tracking, built with .NET MAUI, ASP.NET Core and Angular.',
      technologies: ['.NET MAUI', 'ASP.NET Core', 'Angular', 'SQL Server', 'REST APIs'],
      image: 'assets/projects/fieldops/screen-1.png',
      orientation: 'landscape',
      featured: true,
      filterTags: ['Web', 'Mobile', 'Backend'],
      caseStudyRoute: '/projects/kinexops',
      gallery: [
        {
          title: 'Web Dashboard',
          orientation: 'landscape',
          images: ['assets/projects/fieldops/screen-2.png']
        }
        // OPTIONAL: when you have mobile screenshots, save them as
        // src/assets/projects/fieldops/mobile-1.png and mobile-2.png, then uncomment:
        // ,{
        //   title: 'Mobile App (.NET MAUI)',
        //   orientation: 'portrait',
        //   images: ['assets/projects/fieldops/mobile-1.png', 'assets/projects/fieldops/mobile-2.png']
        // }
      ],
      problem:
        'Coordinating field workers, tasks and safety compliance across sites is difficult without a shared, real-time source of truth between office and field.',
      solution:
        'KinexOps was designed and built end-to-end: a mobile app for field workers, backend APIs, and a web dashboard for administrators to monitor operations, safety compliance and analytics.',
      keyFeatures: [
        'Field worker coordination, task allocation and operational activity tracking',
        'HSE workflows: digital Permit-to-Work (PTW), incident reporting and safety monitoring',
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
      id: 'nelvo',
      name: 'Nelvo',
      category: 'Ride-Hailing Mobile & Admin Platform',
      tagline: 'Book, drive and manage rides, with real-time updates end to end.',
      description:
        'A complete ride-hailing platform: a cross-platform rider and driver mobile app built with .NET MAUI, an ASP.NET Core Web API, and an Angular administration dashboard with real-time ride updates and push notifications.',
      technologies: ['.NET MAUI', 'C#', 'ASP.NET Core Web API', 'Angular', 'SignalR', 'Google Maps', 'Firebase'],
      image: 'assets/projects/nelvo/web-1.png',
      orientation: 'landscape',
      featured: true,
      status: 'active',
      filterTags: ['Web', 'Mobile', 'Backend'],
      caseStudyRoute: '/projects/nelvo',
      gallery: [
        {
          title: 'Admin Dashboard (Angular)',
          orientation: 'landscape',
          images: ['assets/projects/nelvo/web-2.png', 'assets/projects/nelvo/web-3.png']
        },
        {
          title: 'Rider & Driver App (.NET MAUI)',
          orientation: 'portrait',
          images: [
            'assets/projects/nelvo/mobile-1.png',
            'assets/projects/nelvo/mobile-2.png',
            'assets/projects/nelvo/mobile-3.png',
            'assets/projects/nelvo/mobile-4.png'
          ]
        }
      ],
      problem:
        'A ride-hailing product needs two tightly connected experiences, one for riders and drivers on the move and one for operators running the platform, kept in sync in real time.',
      solution:
        'Nelvo delivers rider and driver workflows in a .NET MAUI app, backed by an ASP.NET Core Web API, with an Angular admin dashboard for operations. SignalR drives real-time ride updates and Firebase handles push notifications.',
      keyFeatures: [
        'Rider and driver workflows for booking, driver onboarding and trip management',
        'Location-based services powered by Google Maps',
        'Real-time ride updates using SignalR',
        'Push-notification integration with Firebase Cloud Messaging',
        'Angular administration dashboard for managing the platform',
        'ASP.NET Core Web API serving both the mobile app and the dashboard'
      ],
      architectureSteps: ['.NET MAUI Rider & Driver App', 'ASP.NET Core Web API + SignalR', 'SQL Server', 'Angular Admin Dashboard'],
      challenges: [
        { title: 'Real-time ride updates', description: 'Keeping riders, drivers and the admin dashboard in sync using SignalR.' },
        { title: 'Location-based services', description: 'Integrating Google Maps for booking, trip tracking and driver location.' },
        { title: 'Two-sided product', description: 'Building rider, driver and administrator experiences on one shared backend.' }
      ]
    },
    {
      id: 'palmtutor',
      name: 'PalmTutor',
      category: 'Global E-Learning Platform',
      tagline: 'Live virtual classrooms and structured courses for students worldwide.',
      description:
        'A full stack e-learning platform, in the spirit of Udemy and Codecademy, offering live virtual classrooms, tiered courses and progress tracking for students across subjects like GMAT/SAT prep, Mathematics, Physics, Chemistry, Biology and Languages.',
      technologies: ['Angular', '.NET Core', 'SQL Server', 'REST APIs', 'WebSockets'],
      image: 'assets/projects/palmtutor/screen-1.png',
      orientation: 'landscape',
      featured: true,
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
      tagline: 'A full stack marketplace with product catalogue management and analytics.',
      description:
        'A full stack e-commerce marketplace built with Angular and ASP.NET Core, with product catalogue management, sales analytics and optimized backend services.',
      technologies: ['Angular', 'ASP.NET Core', 'SQL Server'],
      image: 'assets/projects/shopsavant/screen-1.png',
      orientation: 'landscape',
      featured: false,
      filterTags: ['Web', 'Backend', 'SaaS'],
      caseStudyRoute: '/projects/shopsavant',
      keyFeatures: [
        'Full stack marketplace built with Angular and ASP.NET Core',
        'Product catalogue management and sales analytics',
        'Optimized database queries and improved performance'
      ],
      architectureSteps: ['Angular Web Application', 'ASP.NET Core API', 'SQL Server']
    },
    {
      id: 'pharmease',
      name: 'Pharmease',
      category: 'E-Pharmacy Platform',
      tagline: 'Search the catalogue, add to cart and check out online.',
      description:
        'An e-pharmacy platform with product catalogue search and checkout, built with Angular, ASP.NET Core and SQL Server.',
      technologies: ['Angular', 'ASP.NET Core', 'SQL Server'],
      orientation: 'landscape',
      featured: false,
      filterTags: ['Web', 'Backend'],
      caseStudyRoute: '/projects/pharmease',
      keyFeatures: [
        'Product catalogue with search',
        'Checkout flow for online orders',
        'Angular frontend backed by ASP.NET Core services and SQL Server'
      ],
      architectureSteps: ['Angular Web Application', 'ASP.NET Core API', 'SQL Server']
    },
    {
      id: 'quickinvoice',
      name: 'QuickInvoice',
      category: 'Invoice Generator',
      tagline: 'A simple, fast invoicing tool for small businesses and freelancers.',
      description:
        'A simple and fast invoicing application focused on usability for small businesses and freelancers.',
      technologies: ['Angular', 'ASP.NET Core', 'SQL Server'],
      image: 'assets/projects/quickinvoice/screen-1.png',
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
        'A transport booking and route-planning platform, including backend services and a user-facing interface.',
      technologies: ['Angular', 'ASP.NET Core', 'SQL Server'],
      image: 'assets/projects/transittrail/screen-1.png',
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
      location: 'Lagos, Nigeria',
      startDate: 'May 2023',
      description: 'Building and maintaining full stack web and mobile applications from requirements to deployment.',
      responsibilities: [
        'Develop and maintain full-stack web and mobile applications using Angular, C#, ASP.NET Core and SQL Server',
        'Design secure REST APIs, database structures and third-party integrations for business and operational platforms',
        'Contribute throughout the software development lifecycle: requirements analysis, implementation, testing, deployment and maintenance',
        'Support technical delivery through code reviews, architecture decisions and mentoring junior developers'
      ],
      technologies: ['Angular', 'C#', 'ASP.NET Core', '.NET MAUI', 'SQL Server', 'REST APIs']
    },
    {
      company: 'Self-Employed (Freelance)',
      role: 'Freelance Full Stack Developer',
      location: 'Remote',
      startDate: '2021',
      description: 'Designing and building custom web and mobile solutions for clients across different industries.',
      responsibilities: [
        'Build custom web and mobile solutions for clients across business services, healthcare, logistics and e-commerce',
        'Develop responsive Angular frontends and ASP.NET Core backend services with an emphasis on maintainability and usability'
      ],
      technologies: ['Angular', 'ASP.NET Core', 'SQL Server']
    },
    {
      company: 'Maxfront Technologies',
      role: 'Junior Software Engineer (Intern)',
      location: 'Lagos, Nigeria',
      startDate: '2021',
      endDate: '2022',
      description: 'Supporting frontend and backend development while gaining hands-on experience with real applications.',
      responsibilities: [
        'Contributed to Angular and .NET Core application modules',
        'Handled SQL Server database tasks, debugging and software testing'
      ],
      technologies: ['Angular', '.NET Core', 'SQL Server']
    }
  ];

  private readonly skillCategories: SkillCategory[] = [
    { title: 'Programming', skills: ['C#', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML5', 'CSS3'] },
    { title: 'Frameworks', skills: ['.NET 6+', 'ASP.NET Core', 'Entity Framework Core', 'Angular', '.NET MAUI', 'FastAPI', 'Bootstrap'] },
    { title: 'Machine Learning & Data', skills: ['scikit-learn', 'Isolation Forest', 'XGBoost', 'SHAP', 'Pandas', 'NumPy', 'Feature Engineering', 'Model Evaluation'] },
    { title: 'Backend & APIs', skills: ['RESTful APIs', 'Microservices', 'Authentication & Authorization', 'Swagger / OpenAPI'] },
    { title: 'Databases & Tools', skills: ['Microsoft SQL Server', 'T-SQL', 'Database Design', 'Query Optimization', 'Git', 'GitHub'] },
    { title: 'Integrations & Practices', skills: ['SignalR', 'WebSockets', 'Firebase Cloud Messaging', 'Google Maps API', 'Payment Gateways', 'Agile / Scrum', 'SDLC', 'HSE Systems', 'Permit-to-Work (PTW)'] }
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