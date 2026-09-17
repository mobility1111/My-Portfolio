
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule, SectionHeadingComponent],
  templateUrl: './contact-section.component.html',
  styleUrls: ['./contact-section.component.css']
})
export class ContactSectionComponent {
  private readonly fb = inject(FormBuilder);

  // Replace these 3 with your real values from the EmailJS dashboard
  // (Step 1 above). Nothing will actually send until these are real.
  private readonly emailJsServiceId = 'service_j1z4qgj';
  private readonly emailJsTemplateId = 'template_t8y0isj';
  private readonly emailJsPublicKey = 'mUhno02jISQgN9jcy';

  // Real contact details from the CV — edit here if they ever change.
  readonly email = 'mobitechnologies8@gmail.com';
  readonly phoneDisplay = '+234 813 417 0891';
  readonly whatsappLink = 'https://wa.me/2348134170891?text=Hi%20Chimaobi%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.';
  readonly githubUrl = 'https://github.com/mobility1111';
  readonly linkedinUrl = 'https://www.linkedin.com/in/chimaobi-godswill-a8a1a2213/';

  readonly state = signal<SubmitState>('idle');

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.state.set('submitting');

    emailjs
      .send(
        this.emailJsServiceId,
        this.emailJsTemplateId,
        {
          from_name: this.form.value.name,
          from_email: this.form.value.email,
          subject: this.form.value.subject,
          message: this.form.value.message
        },
        this.emailJsPublicKey
      )
      .then(() => {
        this.state.set('success');
        this.form.reset();
      })
      .catch((error) => {
        console.error('EmailJS send failed:', error);
        this.state.set('error');
      });
  }
}