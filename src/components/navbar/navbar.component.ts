import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo Image -->
          <div class="flex-shrink-0 flex items-center cursor-pointer" (click)="scrollTo('hero')">
            <!-- Asumiendo que el usuario sube el archivo a assets/logo.png -->
            <img src="https://res.cloudinary.com/dip259ppv/image/upload/v1770747004/nksvg_bqnf5u.svg" alt="Niuki Marketing" class="h-10 md:h-12 w-auto object-contain">
          </div>

          <!-- Desktop Menu -->
          <div class="hidden md:flex space-x-8 items-center">
            <button (click)="scrollTo('about')" class="text-gray-600 hover:text-[#ff5a00] font-medium transition-colors">Quiénes Somos</button>
            <button (click)="scrollTo('gallery')" class="text-gray-600 hover:text-[#ff5a00] font-medium transition-colors">Portafolio</button>
            <button (click)="scrollTo('stats')" class="text-gray-600 hover:text-[#ff5a00] font-medium transition-colors">Resultados</button>
            <button (click)="scrollTo('contact')" class="px-6 py-2 bg-[#ff5a00] text-white font-bold rounded-full hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-0.5">
              Contáctanos
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <div class="md:hidden flex items-center">
            <button (click)="toggleMenu()" class="text-gray-600 hover:text-[#ff5a00] focus:outline-none p-2">
              <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                @if (!isOpen()) {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                } @else {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (isOpen()) {
        <div class="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl h-screen">
          <div class="px-4 pt-8 pb-3 space-y-4 flex flex-col items-center">
            <button (click)="scrollTo('about')" class="block px-3 py-3 text-2xl font-bold text-gray-800 hover:text-[#ff5a00]">Quiénes Somos</button>
            <button (click)="scrollTo('gallery')" class="block px-3 py-3 text-2xl font-bold text-gray-800 hover:text-[#ff5a00]">Portafolio</button>
            <button (click)="scrollTo('stats')" class="block px-3 py-3 text-2xl font-bold text-gray-800 hover:text-[#ff5a00]">Resultados</button>
            <button (click)="scrollTo('contact')" class="mt-8 w-full max-w-xs text-center px-6 py-4 bg-[#ff5a00] text-white text-xl font-bold rounded-full shadow-xl">Contáctanos</button>
          </div>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  isOpen = signal(false);

  toggleMenu() {
    this.isOpen.update(v => !v);
  }

  scrollTo(id: string) {
    this.isOpen.set(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}