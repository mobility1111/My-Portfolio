import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from 'src/app/core/models/experience.model';
import { ProjectService } from 'src/app/core/services/project.service';
import { TechnologyBadgeComponent } from 'src/app/shared/components/technology-badge/technology-badge.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule,TechnologyBadgeComponent ],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
   private readonly projectService = inject(ProjectService);
  readonly experiences: Experience[] = this.projectService.getExperiences();

}
