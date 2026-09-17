import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Experience } from 'src/app/core/models/experience.model';
import { ProjectService } from 'src/app/core/services/project.service';
import { SectionHeadingComponent } from 'src/app/shared/components/section-heading/section-heading.component';
import { TechnologyBadgeComponent } from 'src/app/shared/components/technology-badge/technology-badge.component';

@Component({
  selector: 'app-experience-preview',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeadingComponent, TechnologyBadgeComponent],
  templateUrl: './experience-preview.component.html',
  styleUrls: ['./experience-preview.component.css']
})
export class ExperiencePreviewComponent {
   private readonly projectService = inject(ProjectService);

  // Only show the current role on the homepage preview; the full
  // history lives on the dedicated /experience page.
  readonly currentExperience: Experience | undefined = this.projectService
    .getExperiences()
    .find(exp => !exp.endDate);

}
