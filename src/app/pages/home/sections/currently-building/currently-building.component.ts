import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectService } from 'src/app/core/services/project.service';
import { Project } from 'src/app/core/models/project.model';

@Component({
  selector: 'app-currently-building',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './currently-building.component.html',
  styleUrls: ['./currently-building.component.css']
})
export class CurrentlyBuildingComponent {
   private readonly projectService = inject(ProjectService);

  // Automatically picks up whichever project (if any) is marked
  // status: 'in-development' in project.service.ts. Add or remove
  // that flag there — nothing here needs to change.
  readonly currentProject: Project | undefined = this.projectService
    .getProjects()
    .find(p => p.status === 'in-development');

}
