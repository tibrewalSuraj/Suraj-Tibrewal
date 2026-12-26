import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrimeTemplate } from 'primeng/api';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { Tag } from 'primeng/tag';
import { Textarea } from 'primeng/textarea';
import { Timeline } from 'primeng/timeline';

export interface SkillItem {
  name: string;
  icon: string;
}

export interface ExperienceItem {
  company: string;
  range?: string;
  role?: string;
  points: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Button,
    Card,
    Tag,
    Timeline,
    InputText,
    Textarea,
    PrimeTemplate,
  ],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
  host: { class: 'portfolio-host' },
})
export class PortfolioComponent {
  readonly year = new Date().getFullYear();
  readonly experienceYears = this.computeExperienceYears(new Date(2022, 2, 1));

  readonly developerName = 'Suraj Tibrewal';
  readonly heroTagline = 'Frontend Developer (Angular) | PrimeNG | RxJS | Performance';
  readonly heroLocationLine = 'Delhi NCR, India';
  readonly heroPhoto = 'surajPic.jpg';
  readonly logoSrc = 'st-logo.png';
  readonly cvHref = 'Suraj_tibrewal_Resume.pdf';

  readonly contactEmail = 'suraj.tibrewal6@gmail.com';
  readonly contactPhoneTel = '+918102880733';
  readonly contactPhoneDisplay = '+91 81028 80733';

  readonly professionalSummary =
    'Frontend Developer (Angular) with 4.5+ years of experience building scalable, UI-focused web applications using Angular 14–21, TypeScript, PrimeNG, and RxJS. I design reusable components, integrate REST APIs, optimize rendering for large datasets, and ship enterprise dashboards in Agile teams.';

  readonly heroLead =
    'I build enterprise Angular applications with reusable components, REST/RxJS integration, and performance-tuned dashboards — shipping quality UI with cross-functional teams.';

  readonly socials = [
    { icon: 'pi pi-github', label: 'GitHub', href: 'https://github.com/tibrewalSuraj' },
    {
      icon: 'pi pi-linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/suraj-tibrewal/',
    },
    { icon: 'pi pi-twitter', label: 'X (Twitter)', href: 'https://x.com/TibrewalSuraj' },
  ] as const;

  readonly aboutStats = computed(() => [
    {
      label: 'Experience',
      value: `${this.experienceYears}+`,
      detail: 'Years with Angular and enterprise UIs',
    },
    {
      label: 'Current role',
      value: 'Angular',
      detail: 'Tecdune Services LLP · DataGardener',
    },
    {
      label: 'Location',
      value: 'NCR',
      detail: 'Delhi NCR, India · Remote-friendly',
    },
  ]);

  readonly skills: SkillItem[] = [
    { name: 'Angular (14–21)', icon: 'pi pi-bolt' },
    { name: 'TypeScript', icon: 'pi pi-code' },
    { name: 'JavaScript (ES6+)', icon: 'pi pi-code' },
    { name: 'PrimeNG', icon: 'pi pi-th-large' },
    { name: 'Angular Material', icon: 'pi pi-table' },
    { name: 'RxJS', icon: 'pi pi-sync' },
    { name: 'HTML5', icon: 'pi pi-code' },
    { name: 'CSS3 / SCSS', icon: 'pi pi-palette' },
    { name: 'REST APIs', icon: 'pi pi-server' },
    { name: 'Lazy loading', icon: 'pi pi-box' },
    { name: 'UI performance', icon: 'pi pi-chart-line' },
    { name: 'Git', icon: 'pi pi-github' },
    { name: 'Jira', icon: 'pi pi-list' },
    { name: 'Responsive design', icon: 'pi pi-mobile' },
    { name: 'Agile / Scrum', icon: 'pi pi-users' },
  ];

  readonly skillsSummaryShort =
    'Angular (14–21), TypeScript, JavaScript (ES6+), PrimeNG, Angular Material, RxJS…';

  readonly skillsSummaryFull =
    'Angular (14–21), TypeScript, JavaScript (ES6+), PrimeNG, Angular Material, HTML5, CSS3, SCSS, RxJS, REST APIs, lazy loading, UI performance, Git, Jira, responsive design, and Agile/Scrum.';

  private readonly skillsPreviewLimit = 6;

  readonly skillsSectionExpanded = signal(false);
  readonly navOpen = signal(false);

  readonly visibleSkills = computed(() => {
    if (this.skillsSectionExpanded() || this.skills.length <= this.skillsPreviewLimit) {
      return this.skills;
    }
    return this.skills.slice(0, this.skillsPreviewLimit);
  });

  readonly showSkillsReadMore = computed(
    () =>
      this.skills.length > this.skillsPreviewLimit ||
      this.skillsSummaryFull.length > this.skillsSummaryShort.length,
  );

  toggleSkillsReadMore(): void {
    this.skillsSectionExpanded.update((v) => !v);
  }

  toggleNav(): void {
    this.navOpen.update((v) => !v);
  }

  closeNav(): void {
    this.navOpen.set(false);
  }

  readonly experience: ExperienceItem[] = [
    {
      company: 'Tecdune Services LLP',
      range: 'March 2022 – Present',
      role: 'Frontend Developer (Angular)',
      points: [
        'Building scalable, responsive Angular applications for DataGardener Solutions (UK), including the production platform at app.datagardener.com.',
        'Shipped features used by 85+ paid users, with a strong focus on performance, reliability, and maintainable architecture.',
        'Implemented reusable components and dynamic tables with filtering, sorting, pagination, and lazy loading.',
        'Integrated REST APIs and handled asynchronous UI flows with RxJS and TypeScript.',
        'Collaborated with backend, QA, and product teams in Agile sprints to deliver production-ready UI.',
      ],
    },
  ];

  readonly projects: ProjectItem[] = [
    {
      title: 'DataGardener Web Application',
      description:
        'Enterprise analytics product for UK company intelligence. Built responsive dashboards and data-heavy UI with search, filters, optimized rendering, and lazy-loaded modules.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tags: ['Angular', 'TypeScript', 'PrimeNG', 'RxJS', 'REST APIs'],
      link: 'https://datagardener.com',
    },
    {
      title: 'UM Admin Panel',
      description:
        'Internal admin panel for system management and configuration. Delivered role-based access, admin workflows, and REST-backed screens for users, permissions, and system data.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      tags: ['Angular', 'TypeScript', 'RBAC', 'REST APIs'],
    },
    {
      title: 'Connect Plus Application',
      description:
        'Web application contribution with Angular and TypeScript. Built and refined UI components, wired REST APIs with RxJS, and improved stability through bug fixes in an Agile team.',
      image:
        'https://images.unsplash.com/photo-1553877522-43269d4ea809?auto=format&fit=crop&w=800&q=80',
      tags: ['Angular', 'TypeScript', 'RxJS', 'REST APIs'],
    },
  ];

  readonly education: EducationItem[] = [
    { degree: 'MCA', institution: 'Magadh University', period: '2016–2021' },
    { degree: 'BCA', institution: 'Magadh University', period: '2013–2016' },
    { degree: '10+2', institution: 'CBSE & BSEB Patna', period: '2011–2013' },
  ];

  contactName = '';
  contactEmailForm = '';
  contactMessage = '';

  readonly formSent = signal(false);
  readonly formSending = signal(false);
  readonly formError = signal('');

  scrollTo(id: string): void {
    this.closeNav();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  async submitContact(): Promise<void> {
    if (!this.contactName.trim() || !this.contactEmailForm.trim() || !this.contactMessage.trim()) {
      this.formError.set('Please fill in your name, email, and message.');
      return;
    }

    this.formSending.set(true);
    this.formError.set('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${this.contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: this.contactName.trim(),
          email: this.contactEmailForm.trim(),
          message: this.contactMessage.trim(),
          _subject: `Portfolio contact from ${this.contactName.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send message');
      }

      this.formSent.set(true);
      this.contactName = '';
      this.contactEmailForm = '';
      this.contactMessage = '';
      window.setTimeout(() => this.formSent.set(false), 5000);
    } catch {
      this.formError.set('Message could not be sent right now. Please email me directly.');
    } finally {
      this.formSending.set(false);
    }
  }

  openProject(url?: string): void {
    if (!url) {
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  private computeExperienceYears(start: Date): number {
    const years = (Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    return Math.max(1, Math.round(years * 2) / 2);
  }
}
