import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-technology-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './technology-badge.component.html',
  styleUrls: ['./technology-badge.component.css']
})
export class TechnologyBadgeComponent {
    @Input() label = '';

}
