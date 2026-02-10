import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="hero" class="relative min-h-[100dvh] flex items-center justify-center bg-white overflow-hidden pt-24 pb-12">
      
      <!-- Minimalist Grid Background -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <!-- Subtle Center Glow (Royal Blue) -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#0033aa] rounded-full blur-[80px] md:blur-[120px] opacity-20 -z-10 mix-blend-multiply"></div>

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <!-- Minimalist Pill Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-100 bg-white/50 backdrop-blur-sm mb-8 md:mb-10 shadow-sm">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-[#ff5a00]"></span>
          </span>
          <span class="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">Niuki Digital</span>
        </div>

        <h1 class="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-gray-900 tracking-tighter leading-[0.95] md:leading-[0.9] mb-8 select-none">
          ELEVAMOS <br>
          <span class="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#0033aa] to-[#2563eb]">
            TU MARCA
            <!-- Decorative minimal underline -->
            <svg class="absolute w-full h-2 md:h-3 -bottom-1 left-0 text-[#ff5a00] opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M0 5 Q 50 10 100 5" stroke="currentColor" stroke-width="3" fill="none" />
            </svg>
          </span>
        </h1>

        <p class="mt-6 md:mt-8 max-w-2xl mx-auto text-lg md:text-2xl text-gray-500 font-light leading-relaxed mb-10 md:mb-12 px-4">
          Transformamos ideas en experiencias digitales. <br class="hidden sm:block">
          Diseñoa de alto <span class="font-medium text-[#0033aa]">IMPACTO</span> para resultados máximos.
        </p>

        <div class="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 w-full sm:w-auto px-4">
          <a href="#gallery" class="w-full sm:w-auto group relative px-10 py-4 bg-[#0033aa] text-white font-bold rounded-full overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-900/30 transition-all duration-300 hover:-translate-y-1 text-center">
            <span class="relative z-10 flex items-center justify-center gap-3">
              Ver Portafolio
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
            <div class="absolute inset-0 bg-[#ff5a00] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
          </a>
          
          <a href="#contact" class="w-full sm:w-auto px-10 py-4 bg-white text-gray-900 font-bold rounded-full border border-gray-200 hover:border-[#ff5a00] hover:text-[#ff5a00] transition-colors duration-300 text-center">
            Hablemos
          </a>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {}