import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillCategory } from 'src/app/core/models/skill.model';

@Component({
  selector: 'app-skill-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill-category.component.html',
  styleUrls: ['./skill-category.component.css']
})
export class SkillCategoryComponent {
  @Input() category!: SkillCategory;

}
