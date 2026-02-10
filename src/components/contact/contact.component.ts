import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="relative py-20 md:py-32 bg-[#000b1f] overflow-hidden text-white">
      
      <!-- Vivid Background Gradients -->
      <div class="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-[#ff5a00] rounded-full blur-[100px] md:blur-[180px] opacity-10 translate-x-1/3 -translate-y-1/4 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-[#0033aa] rounded-full blur-[100px] md:blur-[150px] opacity-30 -translate-x-1/3 translate-y-1/4 pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
          
          <!-- Left: Big Impact Text -->
          <div>
            <span class="inline-block py-1 px-3 rounded-full bg-blue-900/30 border border-blue-500/30 backdrop-blur-md text-[#ff5a00] text-xs font-bold tracking-[0.2em] uppercase mb-6 md:mb-8">
              Contáctanos
            </span>
            
            <h2 class="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6 md:mb-8">
              VAMOS A <br>
              <!-- Gradient updated to use Royal Blue -->
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-[#0033aa]">CREAR.</span>
            </h2>
            
            <p class="text-lg md:text-xl text-blue-100/60 font-light leading-relaxed max-w-lg mb-8 md:mb-12">
              ¿Listo para romper el molde? Llevamos tu marca al siguiente nivel con estrategias que impactan y diseños que enamoran.
            </p>

            <!-- CTA Button decoration -->
            <div class="hidden lg:flex items-center gap-4">
              <div class="w-16 h-[1px] bg-blue-800"></div>
              <span class="text-blue-400 text-sm tracking-widest uppercase">Agenda tu cita o cotiza</span>
            </div>
          </div>

          <!-- Right: Interactive Contact Cards -->
          <div class="flex flex-col space-y-4 md:space-y-6">
            
            <!-- Email Card -->
            <a href="mailto:niukimarketing@gmail.com" class="group relative p-6 md:p-8 rounded-3xl bg-blue-900/10 border border-blue-500/20 hover:bg-[#ff5a00] hover:border-[#ff5a00] transition-all duration-500 overflow-hidden backdrop-blur-sm">
              <div class="absolute right-0 top-0 p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg class="w-6 h-6 md:w-8 md:h-8 text-white -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              
              <div class="relative z-10">
                <span class="block text-xs md:text-sm text-blue-300 group-hover:text-white/80 font-bold tracking-widest uppercase mb-1 md:mb-2 transition-colors">Escríbenos</span>
                <span class="block text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight break-all">niukimarketing@gmail.com</span>
              </div>
            </a>

            <!-- Phone Card -->
            <a href="tel:3141705292" class="group relative p-6 md:p-8 rounded-3xl bg-blue-900/10 border border-blue-500/20 hover:bg-white hover:border-white transition-all duration-500 overflow-hidden backdrop-blur-sm">
              <div class="absolute right-0 top-0 p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg class="w-6 h-6 md:w-8 md:h-8 text-gray-900 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              
              <div class="relative z-10">
                <span class="block text-xs md:text-sm text-blue-300 group-hover:text-gray-500 font-bold tracking-widest uppercase mb-1 md:mb-2 transition-colors">Llámanos</span>
                <span class="block text-3xl sm:text-4xl md:text-5xl font-bold text-white group-hover:text-gray-900 tracking-tight transition-colors">314 170 5292</span>
              </div>
            </a>

          </div>
        </div>
      </div>
    </section>
  `
})
export class ContactComponent {}