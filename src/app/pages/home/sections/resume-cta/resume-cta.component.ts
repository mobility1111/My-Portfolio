import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-resume-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './resume-cta.component.html',
  styleUrls: ['./resume-cta.component.css']
})
export class ResumeCtaComponent {
    readonly resumePath = 'assets/resume/chimaobi-godswill-resume.pdf';

}
