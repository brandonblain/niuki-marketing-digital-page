import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="py-16 md:py-24 bg-[#0033aa] relative overflow-hidden text-white">
      
      <!-- Background Texture/Shape -->
      <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-white opacity-[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          
          <!-- Image Composition -->
          <div class="relative mb-16 lg:mb-0 group px-4 lg:px-0">
            <!-- Decorative Border Frame -->
            <div class="absolute inset-0 border-2 border-[#ff5a00] translate-x-4 translate-y-4 rounded-2xl transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 hidden sm:block"></div>
            
            <div class="relative rounded-2xl overflow-hidden shadow-2xl">
              <div class="absolute inset-0 bg-[#0033aa] mix-blend-color opacity-20 pointer-events-none z-10"></div>
              <img 
                src="https://res.cloudinary.com/dip259ppv/image/upload/v1770749776/asd_eaqgxk.png" 
                alt="Equipo Niuki" 
                class="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              >
            </div>
            
            <!-- Floating Badge -->
            <div class="absolute -bottom-6 -right-2 md:-right-6 bg-white text-[#0033aa] p-4 md:p-6 rounded-xl shadow-xl">
              <p class="text-3xl md:text-4xl font-black">#1</p>
              <p class="text-[10px] md:text-xs font-bold uppercase tracking-wider">En Tendencias</p>
            </div>
          </div>

          <!-- Content -->
          <div>
            <div class="inline-flex items-center gap-2 mb-6">
               <span class="w-8 h-[2px] bg-[#ff5a00]"></span>
               <h2 class="text-[#ff5a00] font-bold tracking-[0.2em] uppercase text-sm">Quiénes Somos</h2>
            </div>
            
            <h3 class="text-4xl md:text-5xl font-black mb-6 md:mb-8 leading-tight">
              CREATIVIDAD <br> 
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">SIN LÍMITES.</span>
            </h3>
            
            <p class="text-base md:text-lg text-blue-100 mb-6 leading-relaxed font-light">
              En Niuki Marketing, rompemos las reglas para crear otras nuevas. No somos solo una agencia; somos tu socio estratégico en un mundo digital saturado.
            </p>
            
            <p class="text-base md:text-lg text-blue-100 mb-10 leading-relaxed font-light">
              Fusionamos el <strong>Azul Rey</strong> de la confianza corporativa con la energía del <strong>Naranja</strong> creativo para entregar identidades visuales que no se pueden ignorar.
            </p>
            
            <!-- Stats Grid -->
            <div class="grid grid-cols-2 gap-4 md:gap-6">
              <div class="bg-white/10 backdrop-blur-md border border-white/10 p-5 md:p-6 rounded-2xl hover:bg-white/20 transition-colors duration-300">
                <p class="text-3xl md:text-4xl font-bold text-white mb-1">20+</p>
                <p class="text-[10px] md:text-xs text-blue-200 uppercase tracking-widest font-semibold">Proyectos Exitosos</p>
              </div>
              <div class="bg-white/10 backdrop-blur-md border border-white/10 p-5 md:p-6 rounded-2xl hover:bg-white/20 transition-colors duration-300">
                <p class="text-3xl md:text-4xl font-bold text-white mb-1">3 Años</p>
                <p class="text-[10px] md:text-xs text-blue-200 uppercase tracking-widest font-semibold">De Experiencia</p>
              </div>
            </div>

            <div class="mt-10">
              <a href="#contact" class="inline-flex items-center gap-2 text-white font-bold border-b-2 border-[#ff5a00] pb-1 hover:text-[#ff5a00] transition-colors">
                Conoce al equipo
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}