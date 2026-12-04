import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-technology-strip',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './technology-strip.component.html',
  styleUrls: ['./technology-strip.component.css']
})
export class TechnologyStripComponent {
  readonly technologies = [
    '.NET',
    'ASP.NET Core',
    'Angular',
    '.NET MAUI',
    'Python',
    'FastAPI',
    'SQL Server',
    'REST APIs',
    'SignalR'
  ];
}