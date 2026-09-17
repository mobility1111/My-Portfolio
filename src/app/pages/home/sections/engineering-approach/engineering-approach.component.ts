import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from 'src/app/shared/components/section-heading/section-heading.component';

interface Stage {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-engineering-approach',
  standalone: true,
  imports: [CommonModule,SectionHeadingComponent],
  templateUrl: './engineering-approach.component.html',
  styleUrls: ['./engineering-approach.component.css']
})
export class EngineeringApproachComponent {
    readonly stages: Stage[] = [
    { number: '01', title: 'Understand', description: 'Understand the user, business requirements and problem before writing code.' },
    { number: '02', title: 'Architect', description: 'Design the application structure, database, APIs and technical approach.' },
    { number: '03', title: 'Build', description: 'Develop reliable frontend, backend and mobile experiences.' },
    { number: '04', title: 'Improve', description: 'Test, optimize, refine and continuously improve the product.' }
  ];

}


