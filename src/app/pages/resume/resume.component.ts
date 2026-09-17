import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from 'src/app/core/services/project.service';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.css']
})
export class ResumeComponent {
  private readonly projectService = inject(ProjectService);

  readonly resumePath = 'assets/resume/chimaobi-godswill-resume.pdf';
  readonly skillCategories = this.projectService.getSkillCategories();

}
