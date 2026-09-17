import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CapabilitiesSectionComponent } from './sections/capabilities-section/capabilities-section.component';
import { HeroSectionComponent } from './sections/hero-section/hero-section.component';
import { TechnologyStripComponent } from './sections/technology-strip/technology-strip.component';
import { FeaturedProjectsComponent } from './sections/featured-projects/featured-projects.component';
import { EngineeringApproachComponent } from './sections/engineering-approach/engineering-approach.component';
import { CurrentlyBuildingComponent } from './sections/currently-building/currently-building.component';
import { ExperiencePreviewComponent } from './sections/experience-preview/experience-preview.component';
import { AboutPreviewComponent } from './sections/about-preview/about-preview.component';
import { SkillsSectionComponent } from './sections/skills-section/skills-section.component';
import { ResumeCtaComponent } from './sections/resume-cta/resume-cta.component';
import { ContactSectionComponent } from './sections/contact-section/contact-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
 imports: [HeroSectionComponent, TechnologyStripComponent, CapabilitiesSectionComponent,FeaturedProjectsComponent
  ,EngineeringApproachComponent,  CurrentlyBuildingComponent, ExperiencePreviewComponent,AboutPreviewComponent
  , SkillsSectionComponent,ResumeCtaComponent,ContactSectionComponent
 ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

}
