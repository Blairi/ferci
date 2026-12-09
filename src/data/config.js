import { asset } from '../utils/asset';

export const config = {
  person: {
    name: 'Fernanda',
    nickname: 'Fercita',
  },

  meta: {
    title: 'Un mes contigo — Para Fercita',
  },

  nav: {
    brand: 'Nuestra historia',
    links: [
      { id: 'inicio', label: 'Inicio' },
      { id: 'primer-mes', label: 'Primer mes' },
      { id: 'recuerdos', label: 'Recuerdos' },
      { id: 'sorpresas', label: 'Sorpresas' },
      { id: 'cierre', label: 'El comienzo' },
    ],
  },

  hero: {
    eyebrow: 'Para mi Fercita',
    title: 'Un mes contigo',
    intro:
      'Hace un mes comenzó una de las historias más bonitas de mi vida...',
    subtitle: 'Un mes escribiendo nuestra historia.',
    cta: 'Volver a vivirlo',
    scrollHint: 'Desliza, bbcita linda <3...',
    photo: asset(
      '/images/memories/E9040BB4-13CB-441C-988F-5A62306736A0_1_105_c.jpeg'
    ),
    photoAlt: 'Nosotros, celebrando nuestro primer mes',
    photoCaption: 'Nuestro primer capítulo.',
  },

  firstMonth: {
    eyebrow: 'Capítulo uno',
    title: 'Nuestro primer mes',
    subtitle:
      'Un mes puede parecer poquito tiempo, pero qué bonito ha sido cada día contigo.',
    startDate: '2026-11-09T13:30:00-06:00',
    datePrefix: 'Desde el',
    units: {
      days: 'Días',
      hours: 'Horas',
      minutes: 'Minutos',
      seconds: 'Segundos',
    },
    note: 'Y esto es solo el comienzo de todo lo que quiero vivir contigo.',
  },

  memories: {
    eyebrow: 'Capítulo dos',
    title: 'Nuestros recuerdos del primer mes.',
    subtitle:
      'Pequeños pedacitos de nosotros que quiero guardar para siempre.',
    password: 'calabacita',
    lock: {
      title: 'Un pequeño secreto...',
      subtitle:
        'Aquí guardé algunos pedacitos de nuestra historia. Son recuerdos que me gustaría conservar con mucho cariño.',
      placeholder: 'Escribe la contraseña',
      submit: 'Descubrir nuestros recuerdos',
      showPassword: 'Mostrar contraseña',
      hidePassword: 'Ocultar contraseña',
      wrong: 'Mmm... esa no es, bonita. Inténtalo otra vez.',
      hint: 'Pista: piensa en algo naranjita',
      sessionNote:
        'Esta contraseña es una pequeña sorpresa visual.',
    },
    unlocked: 'Nuestros recuerdos',
    lockAgain: 'Cerrar nuestros recuerdos',
    note: 'Faltaron más fotos pero estas son solo algunas de mis momentos favoritos contigo bb',
  },

  surprises: {
    eyebrow: 'Capítulo tres',
    title: 'Hay cositas que quiero que sepas...',
    subtitle:
      'Abre cada sobre con calma. Dentro guardé pensamientos que me nacen del corazón.',
    hint: 'Toca un sobre para descubrir su mensaje.',
  },

  closing: {
    eyebrow: 'Nuestro primer capítulo',
    title: 'Si este fue solamente nuestro primer mes...',
    message:
      'no puedo imaginar lo bonito que será todo lo que todavía nos falta vivir.',
    detail:
      'Gracias por este primer capítulo, mi Fercita. Quiero seguir escribiendo muchos más contigo.',
    signature: 'Con muchísimo cariño, para ti.',
    footer: 'Nuestra historia',
    backToTop: 'Volver al inicio',
  },
};

export default config;
