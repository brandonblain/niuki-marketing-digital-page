import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-stats',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="stats" class="py-24 bg-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <!-- Text -->
          <div class="mb-12 lg:mb-0">
            <h2 class="text-base text-[#ff5a00] font-semibold tracking-wide uppercase">El Poder del Marketing</h2>
            <h3 class="text-4xl font-extrabold text-gray-900 mb-6">Resultados Reales</h3>
            <p class="text-lg text-gray-600 mb-6">
              La diferencia entre una marca estática y una en movimiento es brutal. 
              Nuestra metodología incrementa drásticamente el engagement.
            </p>
            <p class="text-lg text-gray-600">
              Pasa el mouse sobre la gráfica para ver la diferencia de impacto entre tener una estrategia profesional y no tenerla.
            </p>
          </div>

          <!-- Interactive Chart Container -->
          <div class="relative bg-gray-50 rounded-3xl p-8 lg:p-12 shadow-inner group">
            <div class="absolute top-0 right-0 p-4 opacity-50">
              <svg class="w-12 h-12 text-gray-300" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            </div>
            
            <h4 class="text-xl font-bold text-gray-800 mb-8 text-center">Nivel de Engagement</h4>
            
            <div class="flex justify-center items-end space-x-8 h-80 w-full max-w-md mx-auto relative">
              
              <!-- Bar 1: Sin Marketing -->
              <div class="flex flex-col items-center w-1/3 h-full justify-end group/bar1">
                <div class="mb-2 text-2xl font-bold text-gray-400 group-hover:text-gray-600 transition-colors duration-500">30%</div>
                <div 
                  class="w-full bg-gray-300 rounded-t-lg transition-all duration-1000 ease-out group-hover:bg-gray-400 relative overflow-hidden"
                  style="height: 30%"
                >
                   <div class="absolute bottom-0 w-full bg-gray-400/20 h-0 transition-all duration-1000 group-hover:h-full"></div>
                </div>
                <div class="mt-4 text-center text-sm font-semibold text-gray-500">Sin Identidad</div>
              </div>

              <!-- Bar 2: Con Niuki -->
              <div class="flex flex-col items-center w-1/3 h-full justify-end group/bar2 relative">
                <!-- Floating Pulse Effect -->
                <div class="absolute -top-12 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-300 transform translate-y-4 group-hover:translate-y-0">
                  <span class="bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">¡Imparable!</span>
                </div>

                <div class="mb-2 text-4xl font-extrabold text-[#ff5a00] transform scale-100 group-hover:scale-110 transition-transform duration-500">85%</div>
                
                <!-- The Bar that grows on hover -->
                <div class="w-full h-full flex items-end relative">
                   <!-- Background container for max height ref -->
                   <div class="w-full bg-orange-100/30 absolute inset-0 rounded-t-lg"></div>
                   
                   <!-- Animated Bar -->
                   <div 
                     class="w-full bg-[#ff5a00] rounded-t-lg shadow-[0_0_20px_rgba(255,90,0,0.5)] transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] h-[30%] group-hover:h-[85%]"
                   >
                     <!-- Shine effect -->
                     <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-[-150%] animate-[shimmer_2s_infinite]"></div>
                   </div>
                </div>
                <div class="mt-4 text-center text-sm font-bold text-gray-900">Con Niuki</div>
              </div>

            </div>
            
            <p class="text-center text-xs text-gray-400 mt-8 italic">
              * Datos basados en métricas promedio de nuestros clientes.
            </p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class StatsComponent {}