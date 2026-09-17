import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillCategoryComponent } from 'src/app/shared/components/skill-category/skill-category.component';
import { SkillCategory } from 'src/app/core/models/skill.model';
import { ProjectService } from 'src/app/core/services/project.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SkillCategoryComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
    private readonly projectService = inject(ProjectService);
  readonly categories: SkillCategory[] = this.projectService.getSkillCategories();

}
