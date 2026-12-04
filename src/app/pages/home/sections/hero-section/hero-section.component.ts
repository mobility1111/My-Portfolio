import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TechnologyBadgeComponent } from 'src/app/shared/components/technology-badge/technology-badge.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    TechnologyBadgeComponent
  ],
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.css']
})
export class HeroSectionComponent {
  readonly technologies = [
    'C#',
    '.NET',
    'ASP.NET Core',
    'Angular',
    '.NET MAUI',
    'Python',
    'SQL Server',
    'REST APIs',
    'SignalR'
  ];
}