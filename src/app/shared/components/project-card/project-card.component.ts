import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '../../../core/models/project.model';
import { TechnologyBadgeComponent } from '../technology-badge/technology-badge.component';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TechnologyBadgeComponent, RevealOnScrollDirective],
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.css']
})
export class ProjectCardComponent {
  @Input() project!: Project;
  @Input() reversed = false;

  get hasGallery(): boolean {
    return this.project.orientation === 'portrait' && !!this.project.galleryImages && this.project.galleryImages.length > 1;
  }
}