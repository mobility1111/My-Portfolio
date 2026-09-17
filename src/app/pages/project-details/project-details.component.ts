import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Project } from 'src/app/core/models/project.model';
import { ProjectService } from 'src/app/core/services/project.service';
import { TechnologyBadgeComponent } from 'src/app/shared/components/technology-badge/technology-badge.component';

@Component({
  selector: 'app-project-details',
  standalone: true,
 imports: [CommonModule, RouterLink, TechnologyBadgeComponent],
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailsComponent {
   private readonly route = inject(ActivatedRoute);
  private readonly projectService = inject(ProjectService);

  project: Project | undefined;

  constructor() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.project = this.projectService.getProjectById(id);
  }

}
