import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface Project {
  id: number;
  type: 'image' | 'video';
  src: string;
  thumb: string;
  title: string;
  aspect: 'vertical' | 'square'; // vertical = 9:16, square = 1:1
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gallery.component.html'
})
export class GalleryComponent {
  selectedProject = signal<Project | null>(null);

  projects: Project[] = [
    { 
      id: 1, 
      type: 'video', 
      title: 'Campaña Pisos Laminados', 
      thumb: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313629/cala_2_dcom14.png', 
      src: 'https://res.cloudinary.com/dip259ppv/video/upload/v1770313708/cala_1_ssryu7.mp4', 
      aspect: 'vertical' 
    },
    { 
      id: 2, 
      type: 'image', 
      title: 'Restaurant Cortes Finos', 
      thumb: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313626/carne_1_dsprq8.png', 
      src: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313626/carne_1_dsprq8.png', 
      aspect: 'square' 
    },
    { 
      id: 3, 
      type: 'image', 
      title: 'Social Media Kit', 
      thumb: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313627/nk_5_xmtzct.png', 
      src: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313627/nk_5_xmtzct.png', 
      aspect: 'square' 
    },
    { 
      id: 4, 
      type: 'video', 
      title: 'Reels para Restaurantes', 
      thumb: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313629/ajas_3_ph3khx.png', 
      src: 'https://res.cloudinary.com/dip259ppv/video/upload/v1770313693/ajas_1_oztzzc.mp4', 
      aspect: 'vertical' 
    },
    { 
      id: 5, 
      type: 'image', 
      title: 'Fotografía de Producto', 
      thumb: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313627/ajas_4_ovpfll.png', 
      src: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770313627/ajas_4_ovpfll.png', 
      aspect: 'square' 
    },
    { 
      id: 6, 
      type: 'video', 
      title: 'Campaña SuperBowl', 
      thumb: 'https://res.cloudinary.com/dip259ppv/image/upload/v1770749273/asf_ztw0kx.png', 
      src: 'https://res.cloudinary.com/dip259ppv/video/upload/v1770313694/ajas_4_ean24o.mp4', 
      aspect: 'vertical' 
    }
  ];

  openProject(project: Project) {
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
  }

  closeProject() {
    this.selectedProject.set(null);
    document.body.style.overflow = 'auto';
  }
}
