import { Component } from '@angular/core';

interface Project {
  id: number;
  title: string;
  description: string;
  media: { type: 'image' | 'video'; url: string }[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects: Project[] = [
    {
      id: 1,
      title: 'Sistema de Administración y Gestión de Productos',
      description: 'Panel de administración con métricas y ventas en tiempo real. Full Stack App desplegada completamente en AWS.',
      media: [
        { type: 'video', url: 'assets/projects/asgp-video1.mp4' },
        { type: 'video', url: 'assets/projects/asgp-video2.mp4' }
      ],
      technologies: ['Node.js', 'Angular', 'SQL Server', 'AWS'],
      githubUrl: 'https://github.com/CristianPurpura/asgp-full-stack'
    },
    {
      id: 2,
      title: 'Habitus',
      description: 'App móvil para el cuidado de la salud con alertas de consumo de agua y calendario para agendar recetas sugeridas por la app en base a gustos.',
      media: [
        { type: 'image', url: 'assets/projects/habitus1.png' },
        { type: 'image', url: 'assets/projects/habitus2.png' },
        { type: 'image', url: 'assets/projects/habitus3.png' },
        { type: 'image', url: 'assets/projects/habitus4.png' },
        { type: 'image', url: 'assets/projects/habitus5.png' },
        { type: 'image', url: 'assets/projects/habitus6.png' },
        { type: 'image', url: 'assets/projects/habitus7.png' },
        { type: 'image', url: 'assets/projects/habitus8.png' },
        { type: 'image', url: 'assets/projects/habitus9.png' },
        { type: 'image', url: 'assets/projects/habitus10.png' },
        { type: 'image', url: 'assets/projects/habitus11.png' },
        { type: 'image', url: 'assets/projects/habitus12.png' },
        { type: 'image', url: 'assets/projects/habitus13.png' },
        { type: 'image', url: 'assets/projects/habitus14.png' }
      ],
      technologies: ['Node.js', 'Ionic', 'Angular', 'Firebase'],
      githubUrl: 'https://github.com/jlarata/habitus'
    },
    {
      id: 3,
      title: 'CRUD de Gestión de Productos',
      description: 'CRUD básico de gestión de productos hecho en Python con pequeña base de datos.',
      media: [
        { type: 'image', url: 'assets/projects/crud-python1.png' },
        { type: 'image', url: 'assets/projects/crud-python2.png' },
        { type: 'image', url: 'assets/projects/crud-python3.png' },
        { type: 'image', url: 'assets/projects/crud-python4.png' }
      ],
      technologies: ['Python'],
      githubUrl: 'https://github.com/CristianPurpura/Proyecto_final_PY'
    },
    {
      id: 4,
      title: 'API RESTful',
      description: 'API con autenticación, Swagger y rate limiting. Desplegada en Vercel.',
      media: [
        { type: 'image', url: 'assets/projects/api-rest1.png' },
        { type: 'image', url: 'assets/projects/api-rest2 (1).png' },
        { type: 'image', url: 'assets/projects/api-rest3.png' }
      ],
      technologies: ['Node.js', 'Express', 'Firebase', 'Vercel'],
      githubUrl: 'https://github.com/CristianPurpura/ProyectoFinalBackconnode'
    }
  ];

  // Track current media index for each project
  currentMediaIndex: { [key: number]: number } = {};

  constructor() {
    // Initialize all projects to show first media
    this.projects.forEach(project => {
      this.currentMediaIndex[project.id] = 0;
    });
  }

  getCurrentMedia(project: Project) {
    const index = this.currentMediaIndex[project.id] || 0;
    return project.media[index];
  }

  nextMedia(project: Project, event: Event) {
    event.stopPropagation();
    const currentIndex = this.currentMediaIndex[project.id] || 0;
    this.currentMediaIndex[project.id] = (currentIndex + 1) % project.media.length;
  }

  prevMedia(project: Project, event: Event) {
    event.stopPropagation();
    const currentIndex = this.currentMediaIndex[project.id] || 0;
    this.currentMediaIndex[project.id] = currentIndex === 0 ? project.media.length - 1 : currentIndex - 1;
  }

  playVideo(event: Event) {
    const video = event.target as HTMLVideoElement;
    video.play();
  }

  pauseVideo(event: Event) {
    const video = event.target as HTMLVideoElement;
    video.pause();
  }
}
