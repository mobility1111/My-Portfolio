import { Component } from '@angular/core';
import { ContactSectionComponent } from '../home/sections/contact-section/contact-section.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ContactSectionComponent],
  template: `<app-contact-section></app-contact-section>`
})
export class ContactComponent {}