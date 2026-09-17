import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillCategory } from 'src/app/core/models/skill.model';
import { ProjectService } from 'src/app/core/services/project.service';
import { SectionHeadingComponent } from 'src/app/shared/components/section-heading/section-heading.component';
import { SkillCategoryComponent } from 'src/app/shared/components/skill-category/skill-category.component';

@Component({
  selector: 'app-skills-section',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent, SkillCategoryComponent],
  templateUrl: './skills-section.component.html',
  styleUrls: ['./skills-section.component.css']
})
export class SkillsSectionComponent {
    private readonly projectService = inject(ProjectService);
  readonly categories: SkillCategory[] = this.projectService.getSkillCategories();

}
