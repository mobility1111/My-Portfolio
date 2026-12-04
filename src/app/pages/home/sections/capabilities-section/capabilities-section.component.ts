import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { TechnologyBadgeComponent } from '../../../../shared/components/technology-badge/technology-badge.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

interface Capability {
  title: string;
  description: string;
  technologies: string[];
}

@Component({
  selector: 'app-capabilities-section',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent, TechnologyBadgeComponent, RevealOnScrollDirective],
  templateUrl: './capabilities-section.component.html',
  styleUrls: ['./capabilities-section.component.css']
})
export class CapabilitiesSectionComponent {
  readonly capabilities: Capability[] = [
    {
      title: 'Web Applications',
      description: 'Modern business applications, dashboards and SaaS platforms designed around real-world workflows.',
      technologies: ['Angular', 'TypeScript', 'Bootstrap', 'CSS']
    },
    {
      title: 'Backend Systems',
      description: 'Secure APIs and business systems designed to support reliable applications and real-world business requirements.',
      technologies: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server']
    },
    {
      title: 'Mobile Applications',
      description: 'Cross-platform mobile applications designed for real users and real operating environments.',
      technologies: ['.NET MAUI', 'REST APIs', 'Android', 'iOS', 'Windows']
    },
    {
      title: 'Real-Time Systems',
      description: 'Live ride tracking, notifications and real-time communication for connected applications.',
      technologies: ['SignalR', 'WebSockets', 'Firebase Cloud Messaging']
    },
    {
      title: 'Machine Learning',
      description: 'Python-based anomaly detection, model evaluation and explainability for transaction monitoring and risk review.',
      technologies: ['Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'SHAP']
    },
    {
      title: 'Integrations',
      description: 'Third-party services that make products work in the real world: payments, maps and push notifications.',
      technologies: ['Payment Gateways', 'Google Maps API', 'Firebase', 'Swagger / OpenAPI']
    }
  ];
}