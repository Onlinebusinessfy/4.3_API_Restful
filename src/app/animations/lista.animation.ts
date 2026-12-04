import {
  trigger,
  transition,
  query,
  stagger,
  style,
  animate
} from '@angular/animations';

export const listaAnimacion = trigger('listaAnimacion', [

  transition('* => *', [

    // Animación de entrada
    query(':enter', [
      style({
        opacity: 0,
        transform: 'translateY(20px)'
      }),

      stagger(80, [
        animate('300ms ease-out', style({
          opacity: 1,
          transform: 'translateY(0)'
        }))
      ])

    ], { optional: true }),

    // Animación de salida
    query(':leave', [
      animate('250ms ease-in', style({
        opacity: 0,
        transform: 'scale(0.85)'
      }))
    ], { optional: true })

  ])

]);
