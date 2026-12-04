import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { AboutComponent } from './pages/about/about.component';
import { SkillsComponent } from './pages/skills/skills.component';
import { ResumeComponent } from './pages/resume/resume.component';
import { ContactComponent } from './pages/contact/contact.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Chimaobi Godswill | Full Stack Software Engineer & Product Builder'
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'Projects | Chimaobi Godswill'
  },
  {
    path: 'projects/:id',
    component: ProjectDetailsComponent,
    title: 'Case Study | Chimaobi Godswill'
  },
  {
    path: 'experience',
    component: ExperienceComponent,
    title: 'Experience | Chimaobi Godswill'
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About | Chimaobi Godswill'
  },
  {
    path: 'skills',
    component: SkillsComponent,
    title: 'Skills | Chimaobi Godswill'
  },
  {
    path: 'resume',
    component: ResumeComponent,
    title: 'Résumé | Chimaobi Godswill'
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact | Chimaobi Godswill'
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Page Not Found | Chimaobi Godswill'
  }
];