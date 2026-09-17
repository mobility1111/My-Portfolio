import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from 'src/app/core/models/project.model';
import { ProjectService } from 'src/app/core/services/project.service';
import { ProjectCardComponent } from 'src/app/shared/components/project-card/project-card.component';
import { SectionHeadingComponent } from 'src/app/shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-featured-projects',
  standalone: true,
    imports: [CommonModule, RouterLink, SectionHeadingComponent, ProjectCardComponent],
  templateUrl: './featured-projects.component.html',
  styleUrls: ['./featured-projects.component.css']
})
export class FeaturedProjectsComponent {
  private readonly projectService = inject(ProjectService);
  readonly projects: Project[] = this.projectService.getFeaturedProjects();

}
