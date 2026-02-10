import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-white py-12 border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-6">
          
          <!-- Left: Brand & Copyright -->
          <div class="flex flex-col items-center md:items-start gap-4">
            <!-- Logo Image -->
            <img src="https://res.cloudinary.com/dip259ppv/image/upload/v1770747004/nksvg_bqnf5u.svg" alt="Niuki Marketing" class="h-10 w-auto object-contain opacity-90 grayscale hover:grayscale-0 transition-all duration-500">
            
            <p class="text-xs text-gray-400 font-medium tracking-wide text-center md:text-left">
              © {{ currentYear }} Todos los derechos reservados.
            </p>
          </div>

          <!-- Right: Minimal Social Links -->
          <nav class="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            <a href="#" class="text-xs font-bold text-gray-500 hover:text-[#ff5a00] transition-colors uppercase tracking-[0.15em]">Instagram</a>
            <a href="#" class="text-xs font-bold text-gray-500 hover:text-[#ff5a00] transition-colors uppercase tracking-[0.15em]">Facebook</a>
            <a href="#" class="text-xs font-bold text-gray-500 hover:text-[#ff5a00] transition-colors uppercase tracking-[0.15em]">LinkedIn</a>
          </nav>
          
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}