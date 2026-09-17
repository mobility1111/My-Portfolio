import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectCardComponent } from 'src/app/shared/components/project-card/project-card.component';
import { Project } from 'src/app/core/models/project.model';
import { ProjectService } from 'src/app/core/services/project.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
   private readonly projectService = inject(ProjectService);
  private readonly allProjects: Project[] = this.projectService.getProjects();

  activeFilter = 'All';

  get filters(): string[] {
    const tags = new Set<string>(['All']);
    this.allProjects.forEach(p => p.filterTags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }

  get filteredProjects(): Project[] {
    if (this.activeFilter === 'All') {
      return this.allProjects;
    }
    return this.allProjects.filter(p => p.filterTags.includes(this.activeFilter));
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

}
