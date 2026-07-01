import { SectorConfig } from './types'

export const sectorsData: Record<string, SectorConfig> = {
  nexor: {
    id: 'nexor',
    name: 'Agencia NexorDT',
    emoji: '🚀',
    title: 'Desarrollamos Webs que Convierten Visitas en Clientes',
    subtitle: 'El estándar de oro en ingeniería web y conversión.',
    description: 'Dejamos atrás las plantillas lentas y genéricas. Diseñamos landing pages ultra-rápidas con microinteracciones avanzadas, bases de datos integradas y optimización psicológica de conversión.',
    ctaText: 'Ver Planes y Tarifas',
    whatsappMessage: 'Hola NexorDT, quiero cotizar una landing page de alto impacto para mi negocio.',
    colors: {
      primary: '#03001e',
      secondary: '#110a30',
      accent: '#00d4ff',
      accentMuted: 'rgba(0, 212, 255, 0.15)',
      text: '#f5f5f7',
      gradient: 'from-[#03001e] via-[#110a30] to-[#03001e]'
    },
    servicesTitle: 'Nuestras Capacidades de Ingeniería',
    services: [
      {
        title: 'Optimización de Conversión (CRO)',
        description: 'Estructuras fluidas basadas en neuromarketing que guían el ojo del visitante directamente hacia la conversión.',
        iconName: 'TrendingUp'
      },
      {
        title: 'Velocidad de Carga Extrema',
        description: 'Código optimizado que obtiene un puntaje impecable de 100/100 en Google PageSpeed Insights.',
        iconName: 'Zap'
      },
      {
        title: 'Backend Serverless Seguro',
        description: 'Formularios integrados directamente con Firebase o bases de datos relacionales. Cero pérdida de datos.',
        iconName: 'Database'
      },
      {
        title: 'Interactividad de Vanguardia',
        description: 'Efectos de glassmorphism, fondos dinámicos de partículas y transiciones líquidas usando Framer Motion.',
        iconName: 'Sparkles'
      }
    ],
    testimonials: [
      {
        name: 'Alejandro Giraldo',
        role: 'Director de Crecimiento',
        company: 'Vertex SaaS',
        quote: 'Nuestra tasa de registro pasó del 3.2% al 12.8% en solo dos semanas tras migrar nuestra landing page al estándar NexorDT.',
        rating: 5,
        avatarInitials: 'AG'
      },
      {
        name: 'Camila Restrepo',
        role: 'Fundadora',
        company: 'Morpho Media',
        quote: 'La atención al detalle en el código, el diseño minimalista de primer nivel y la fluidez de las animaciones nos posicionaron como líderes del mercado.',
        rating: 5,
        avatarInitials: 'CR'
      }
    ],
    faqs: [
      {
        question: '¿Qué diferencia hay entre una plantilla clásica y NexorDT?',
        answer: 'Las plantillas genéricas están cargadas de código basura, pesan megabytes y cargan lento, ahuyentando hasta al 50% de tus clientes. NexorDT diseña a medida desde cero con React y Tailwind, garantizando tiempos de carga inferiores a un segundo y una experiencia visual premium incomparable.'
      },
      {
        question: '¿Cómo funciona la captura de leads integrada?',
        answer: 'Todas nuestras landings cuentan con integración directa de formularios a través de endpoints seguros en la nube. Los datos de tus prospectos se guardan en tiempo real, se notifican por WhatsApp o Email y se pueden integrar automáticamente con tu CRM favorito.'
      }
    ]
  },
  dentist: {
    id: 'dentist',
    name: 'Dentista / Clínica Dental',
    emoji: '🦷',
    title: 'La Sonrisa que Sueñas, Diseñada por Expertos',
    subtitle: 'Tecnología odontológica avanzada y estética dental premium.',
    description: 'Transformamos vidas devolviendo la confianza a tu sonrisa. Especialistas en diseño de sonrisa digital, ortodoncia invisible e implantes de alta precisión en un ambiente diseñado para tu confort absoluto.',
    ctaText: 'Agendar Valoración Gratuita',
    whatsappMessage: 'Hola, me gustaría agendar una cita de valoración dental de cortesía.',
    colors: {
      primary: '#091c1f',
      secondary: '#102a2d',
      accent: '#00f5d4',
      accentMuted: 'rgba(0, 245, 212, 0.15)',
      text: '#f8fafd',
      gradient: 'from-[#091c1f] via-[#102a2d] to-[#091c1f]'
    },
    servicesTitle: 'Tratamientos Odontológicos Premium',
    services: [
      {
        title: 'Diseño de Sonrisa Digital',
        description: 'Simulación digital en 3D para proyectar tu sonrisa perfecta antes de iniciar cualquier tratamiento.',
        iconName: 'Sparkles'
      },
      {
        title: 'Ortodoncia Invisible',
        description: 'Alineadores invisibles ultra-cómodos y estéticos. Sin brackets, sin dolor, con resultados rápidos.',
        iconName: 'Layers'
      },
      {
        title: 'Implantes Clínicos 3D',
        description: 'Procedimientos guiados por tomografía computarizada para una colocación indolora, segura y duradera.',
        iconName: 'ShieldCheck'
      }
    ],
    testimonials: [
      {
        name: 'Dr. Alejandro Ruiz',
        role: 'Director Médico',
        company: 'OdontoMed',
        quote: 'La claridad en la explicación de cada tratamiento y la calidez humana del equipo es inigualable. Recomiendo 100% esta clínica.',
        rating: 5,
        avatarInitials: 'AR'
      },
      {
        name: 'Catalina Mendoza',
        role: 'Paciente',
        company: 'Diseño de Sonrisa',
        quote: 'Me realicé la ortodoncia invisible y nadie notó que la llevaba. Los resultados en solo 6 meses superaron mis expectativas.',
        rating: 5,
        avatarInitials: 'CM'
      }
    ],
    faqs: [
      {
        question: '¿Qué incluye la primera consulta de valoración?',
        answer: 'Incluye examen clínico completo, radiografía panorámica digital y un plan de tratamiento personalizado con simulación 3D sin costo adicional.'
      },
      {
        question: '¿Cuentan con opciones de financiación?',
        answer: 'Sí, ofrecemos planes de financiamiento directo a cuotas sin intereses para tratamientos de ortodoncia, implantes y diseño de sonrisa.'
      }
    ]
  },
  restaurant: {
    id: 'restaurant',
    name: 'Restaurante / Alta Cocina',
    emoji: '🍕',
    title: 'Sabores de Autor que Despiertan tus Sentidos',
    subtitle: 'Gastronomía moderna, ingredientes locales y ambiente excepcional.',
    description: 'Una fusión culinaria única donde cada plato cuenta una historia. Disfruta de un viaje de texturas y aromas diseñado por nuestro galardonado chef, maridado con una selección exclusiva de vinos.',
    ctaText: 'Reservar Mesa de Autor',
    whatsappMessage: 'Hola, me gustaría reservar una mesa para el servicio de cena.',
    colors: {
      primary: '#1a0f0a',
      secondary: '#2c1810',
      accent: '#ff9f1c',
      accentMuted: 'rgba(255, 159, 28, 0.15)',
      text: '#fffaf5',
      gradient: 'from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a]'
    },
    servicesTitle: 'Nuestra Experiencia Gastronómica',
    services: [
      {
        title: 'Cena de Pasos de Autor',
        description: 'Un menú degustación de 7 tiempos que redefine la comida local utilizando técnicas moleculares.',
        iconName: 'Award'
      },
      {
        title: 'Cava de Vinos Internacionales',
        description: 'Un viaje vinícola guiado por nuestro sommelier certificado, maridado a la perfección con tu plato.',
        iconName: 'Compass'
      },
      {
        title: 'Eventos y Mesas Privadas',
        description: 'Salones exclusivos para celebraciones especiales o reuniones ejecutivas con menú personalizado.',
        iconName: 'Users'
      }
    ],
    testimonials: [
      {
        name: 'Daniel Vargas',
        role: 'Crítico de Cocina',
        company: 'Gourmet Club',
        quote: 'El pulpo braseado es una obra maestra culinaria. El servicio es impecable y la atmósfera es íntima y sofisticada.',
        rating: 5,
        avatarInitials: 'DV'
      },
      {
        name: 'Sofia de la Vega',
        role: 'Comensal Exclusivo',
        company: 'Cena Maridaje',
        quote: 'La experiencia de la mesa del chef superó todo lo conocido. Ver preparar los platos con tanto detalle es arte.',
        rating: 5,
        avatarInitials: 'SV'
      }
    ],
    faqs: [
      {
        question: '¿Con cuánta anticipación debo reservar?',
        answer: 'Recomendamos reservar con al menos 48 horas de anticipación para fines de semana, ya que contamos con aforo limitado para preservar la experiencia.'
      },
      {
        question: '¿Ofrecen opciones vegetarianas o sin gluten?',
        answer: 'Sí, contamos con un menú alternativo adaptado para dietas vegetarianas, veganas y libres de gluten. Infórmanos al realizar tu reserva.'
      }
    ]
  },
  gym: {
    id: 'gym',
    name: 'Gimnasio / Fitness Studio',
    emoji: '🏋️',
    title: 'Entrena sin Límites, Forja tu Mejor Versión',
    subtitle: 'Instalaciones de clase mundial y entrenadores de élite.',
    description: 'No es solo levantar pesas, es transformar tu estilo de vida. Accede a equipo de fuerza de última tecnología, zonas de cardio avanzado, clases grupales intensas y asesoría nutricional adaptada a tus objetivos.',
    ctaText: 'Obtener Pase de 3 Días',
    whatsappMessage: 'Hola, quiero reclamar mi pase gratuito de 3 días para entrenar.',
    colors: {
      primary: '#090d02',
      secondary: '#121a04',
      accent: '#ccff00',
      accentMuted: 'rgba(204, 255, 0, 0.15)',
      text: '#fdfef8',
      gradient: 'from-[#090d02] via-[#121a04] to-[#090d02]'
    },
    servicesTitle: 'Programas de Alto Rendimiento',
    services: [
      {
        title: 'Zona de Fuerza de Élite',
        description: 'Máquinas de carga de disco biomecánicamente óptimas para maximizar el estímulo muscular de forma segura.',
        iconName: 'Flame'
      },
      {
        title: 'Entrenamiento de Alta Intensidad',
        description: 'Clases dinámicas de HIIT y Crosstraining guiadas por atletas certificados para disparar tu resistencia.',
        iconName: 'Zap'
      },
      {
        title: 'Plan Nutricional Biométrico',
        description: 'Evaluación de composición corporal inbody y diseño de dieta personalizada según tus metas físicas.',
        iconName: 'Target'
      }
    ],
    testimonials: [
      {
        name: 'Carlos Estepa',
        role: 'Miembro Activo',
        company: 'Fuerza 360',
        quote: 'Las instalaciones son impecables y la comunidad te empuja a dar el máximo. Logré bajar 10kg en solo 3 meses.',
        rating: 5,
        avatarInitials: 'CE'
      },
      {
        name: 'Diana Marcela',
        role: 'Atleta Fitness',
        company: 'Rendimiento Pro',
        quote: 'El nivel de los entrenadores es superlativo. Saben guiarte para evitar lesiones y mejorar tu técnica de levantamiento.',
        rating: 5,
        avatarInitials: 'DM'
      }
    ],
    faqs: [
      {
        question: '¿Qué incluye la membresía VIP?',
        answer: 'Acceso ilimitado 24/7 a todas las sedes, todas las clases grupales, 2 mediciones corporales al mes, zona húmeda (sauna/turco) y casillero privado.'
      },
      {
        question: '¿Tienen entrenadores personalizados?',
        answer: 'Sí, contamos con un equipo de entrenadores personales calificados que diseñarán sesiones específicas e individuales para acelerar tus resultados.'
      }
    ]
  },
  lawyer: {
    id: 'lawyer',
    name: 'Abogado / Firma Legal',
    emoji: '⚖️',
    title: 'Estrategia Legal Rigurosa, Resultados Concretos',
    subtitle: 'Especialistas en defensa judicial, derecho corporativo y arbitraje.',
    description: 'Protegemos tu patrimonio y tus intereses corporativos con la máxima confidencialidad, rigor analítico y solvencia jurídica. Más de 15 años de éxito probado en litigios comerciales complejos.',
    ctaText: 'Programar Consulta Privada',
    whatsappMessage: 'Hola, deseo agendar una consulta legal de carácter confidencial.',
    colors: {
      primary: '#0c0f1d',
      secondary: '#151a31',
      accent: '#dfb76c',
      accentMuted: 'rgba(223, 183, 108, 0.15)',
      text: '#f7f8fa',
      gradient: 'from-[#0c0f1d] via-[#151a31] to-[#0c0f1d]'
    },
    servicesTitle: 'Áreas de Práctica Jurídica',
    services: [
      {
        title: 'Derecho Corporativo & Fusiones',
        description: 'Estructuración jurídica de transacciones, cumplimiento normativo interno y blindaje de contratos comerciales.',
        iconName: 'Briefcase'
      },
      {
        title: 'Litigio Comercial de Alto Riesgo',
        description: 'Defensa estratégica ante tribunales en disputas civiles, contractuales, financieras y de seguros.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Propiedad Intelectual',
        description: 'Registro internacional de marcas, patentes, secretos industriales y defensa contra piratería corporativa.',
        iconName: 'Bookmark'
      }
    ],
    testimonials: [
      {
        name: 'Fernando Restrepo',
        role: 'CEO',
        company: 'Global Holdings S.A.',
        quote: 'La precisión en la estrategia de la firma nos ahorró un pleito de millones de dólares. Excelencia intelectual en su máximo esplendor.',
        rating: 5,
        avatarInitials: 'FR'
      },
      {
        name: 'Patricia Jaramillo',
        role: 'Directora Legal',
        company: 'Nova Devs',
        quote: 'Llevaron nuestra estructuración de ronda de inversión de forma impecable. Transmiten seguridad técnica y visión comercial.',
        rating: 5,
        avatarInitials: 'PJ'
      }
    ],
    faqs: [
      {
        question: '¿Cómo se manejan los honorarios profesionales?',
        answer: 'Ofrecemos esquemas flexibles según el tipo de asunto: tarifa horaria auditada, iguala mensual corporativa o cuota de litis según el éxito del caso.'
      },
      {
        question: '¿Garantizan el éxito del proceso?',
        answer: 'Por ética profesional ningún abogado puede garantizar un fallo. Sin embargo, garantizamos una rigurosa auditoría de probabilidades y la ejecución de la estrategia de defensa de mayor solidez técnica disponible.'
      }
    ]
  },
  realestate: {
    id: 'realestate',
    name: 'Inmobiliaria / Bienes Raíces',
    emoji: '🏠',
    title: 'Propiedades Exclusivas que Elevan tu Estilo de Vida',
    subtitle: 'Venta y alquiler de bienes raíces de lujo y proyectos residenciales.',
    description: 'Acceso exclusivo al portafolio de propiedades más codiciado de la ciudad. Casas campestres, penthouses modernos y terrenos de alta valorización con acompañamiento legal y financiero de principio a fin.',
    ctaText: 'Ver Catálogo de Lujo',
    whatsappMessage: 'Hola, deseo recibir información sobre las propiedades exclusivas disponibles.',
    colors: {
      primary: '#051b14',
      secondary: '#0b2e23',
      accent: '#10b981',
      accentMuted: 'rgba(16, 185, 129, 0.15)',
      text: '#f2f9f6',
      gradient: 'from-[#051b14] via-[#0b2e23] to-[#051b14]'
    },
    servicesTitle: 'Nuestras Soluciones Inmobiliarias',
    services: [
      {
        title: 'Propiedades de Ultra-Lujo',
        description: 'Casas de diseño de arquitectos renombrados con acabados de importación en las mejores ubicaciones.',
        iconName: 'Home'
      },
      {
        title: 'Inversión y Alta Valorización',
        description: 'Oportunidades de inversión en etapas de preventa con tasas de retorno de inversión inmobiliaria garantizadas.',
        iconName: 'TrendingUp'
      },
      {
        title: 'Asesoría Jurídica y Tributaria',
        description: 'Estudio de títulos, planeación fiscal inmobiliaria y estructuración de créditos hipotecarios preferenciales.',
        iconName: 'FileText'
      }
    ],
    testimonials: [
      {
        name: 'Mauricio Cadavid',
        role: 'Inversionista',
        company: 'Proyectos Capital',
        quote: 'El profesionalismo del equipo es fantástico. Compré dos apartamentos sobre planos que hoy tienen un 35% de valorización.',
        rating: 5,
        avatarInitials: 'MC'
      },
      {
        name: 'Isabella Ortiz',
        role: 'Propietaria',
        company: 'Hogar Campestre',
        quote: 'Encontraron exactamente el penthouse que buscábamos. Se encargaron de toda la tramitología de forma transparente y ágil.',
        rating: 5,
        avatarInitials: 'IO'
      }
    ],
    faqs: [
      {
        question: '¿Tienen propiedades fuera del mercado general (Off-Market)?',
        answer: 'Sí, contamos con un portafolio exclusivo de propiedades de alta gama que no se listan públicamente por motivos de privacidad de los propietarios.'
      },
      {
        question: '¿Ofrecen asesoramiento para extranjeros?',
        answer: 'Por supuesto. Guiamos a compradores internacionales en todo el proceso de canalización de divisas, tributación local y registro legal de su inversión.'
      }
    ]
  },
  barber: {
    id: 'barber',
    name: 'Barbería / Club de Caballeros',
    emoji: '💇',
    title: 'Corte, Estilo y Tradición con Carácter',
    subtitle: 'Peluquería clásica, afeitado tradicional de navaja y bar de cortesía.',
    description: 'Más que un corte de cabello, un ritual de cuidado masculino. Ponte cómodo en nuestros sillones clásicos, disfruta de una buena copa de whisky o café premium de origen mientras nuestros maestros barberos esculpen tu estilo.',
    ctaText: 'Reservar Turno con Maestro Barbero',
    whatsappMessage: 'Hola, deseo reservar un turno para corte de cabello y arreglo de barba.',
    colors: {
      primary: '#151311',
      secondary: '#25211d',
      accent: '#e07a5f',
      accentMuted: 'rgba(224, 122, 95, 0.15)',
      text: '#f7f4f2',
      gradient: 'from-[#151311] via-[#25211d] to-[#151311]'
    },
    servicesTitle: 'Nuestros Rituales Masculinos',
    services: [
      {
        title: 'Corte de Autor',
        description: 'Asesoría de visagismo según tus facciones para diseñar un corte que resalte tu estilo personal y profesional.',
        iconName: 'Scissors'
      },
      {
        title: 'Afeitado de Navaja Tradicional',
        description: 'Ritual clásico de toalla caliente, aceites esenciales pre-shave, navaja libre y loción calmante premium.',
        iconName: 'Flame'
      },
      {
        title: 'Tratamiento de Detox Capilar',
        description: 'Exfoliación profunda del cuero cabelludo con mascarillas de carbón activo para regular la grasa e hidratar.',
        iconName: 'Sparkles'
      }
    ],
    testimonials: [
      {
        name: 'Julian Restrepo',
        role: 'Cliente Frecuente',
        company: 'Socio Club',
        quote: 'La atención al detalle es insuperable. El ambiente, la música, los barberos y la cerveza de cortesía hacen que sea el mejor momento de la semana.',
        rating: 5,
        avatarInitials: 'JR'
      },
      {
        name: 'Guillermo Prieto',
        role: 'Ejecutivo',
        company: 'Ritual Barba',
        quote: 'El arreglo de barba con toalla caliente es adictivo. Una relajación total con un resultado estético sumamente pulcro.',
        rating: 5,
        avatarInitials: 'GP'
      }
    ],
    faqs: [
      {
        question: '¿Qué incluye la bebida de cortesía?',
        answer: 'Todos tus servicios incluyen café espresso italiano de especialidad, cerveza artesanal premium o una medida de whisky de malta seleccionada.'
      },
      {
        question: '¿Es obligatorio reservar con anticipación?',
        answer: 'Atendemos turnos reservados prioritariamente para evitar esperas molestas, pero puedes pasar y si hay disponibilidad te atenderemos con gusto.'
      }
    ]
  },
  hotel: {
    id: 'hotel',
    name: 'Hotel / Boutique Resort',
    emoji: '🏨',
    title: 'Tu Oasis Privado de Confort y Sofisticación',
    subtitle: 'Hospedaje boutique, gastronomía Michelin y spa de relajación.',
    description: 'En el corazón de la ciudad o rodeado de naturaleza sublime. Descubre habitaciones con diseño arquitectónico contemporáneo, sábanas de lino egipcio, mayordomo privado y una atención obsesiva por los pequeños detalles.',
    ctaText: 'Reservar Suite de Lujo',
    whatsappMessage: 'Hola, me gustaría consultar la disponibilidad de suites para el próximo fin de semana.',
    colors: {
      primary: '#1c1b18',
      secondary: '#2e2b26',
      accent: '#d4af37',
      accentMuted: 'rgba(212, 175, 55, 0.15)',
      text: '#fcfaf5',
      gradient: 'from-[#1c1b18] via-[#2e2b26] to-[#1c1b18]'
    },
    servicesTitle: 'Comodidades de Clase Mundial',
    services: [
      {
        title: 'Suites con Vista Panorámica',
        description: 'Habitaciones domotizadas con jacuzzi privado, ventanales de piso a techo y lencería premium de hotel 5 estrellas.',
        iconName: 'Home'
      },
      {
        title: 'Spa & Wellness Sanctuary',
        description: 'Tratamientos de masaje holístico, circuito hídrico completo y piscinas de borde infinito temperadas.',
        iconName: 'Waves'
      },
      {
        title: 'Mayordomo y Conserjería 24/7',
        description: 'Atención hiper-personalizada para coordinar reservas, tours privados en helicóptero y compras exclusivas.',
        iconName: 'UserCheck'
      }
    ],
    testimonials: [
      {
        name: 'Helena von Weber',
        role: 'Viajera Frecuente',
        company: 'Estadía Master',
        quote: 'He estado en los mejores hoteles de Europa y el nivel de sofisticación y calidez humana de este resort es digno de aplauso.',
        rating: 5,
        avatarInitials: 'HW'
      },
      {
        name: 'Ricardo Vélez',
        role: 'Huésped Suite Presidencial',
        company: 'Fin de Semana Especial',
        quote: 'La piscina sin fin al atardecer con vista sobre la cordillera es inolvidable. Cada comida fue un espectáculo sensorial.',
        rating: 5,
        avatarInitials: 'RV'
      }
    ],
    faqs: [
      {
        question: '¿A qué hora es el Check-In y Check-Out?',
        answer: 'El Check-In es a las 15:00 horas y el Check-Out a las 11:00 horas. Sujeto a disponibilidad, ofrecemos Late Check-Out sin costo para socios VIP.'
      },
      {
        question: '¿El desayuno está incluido en la tarifa?',
        answer: 'Todas nuestras reservas directas incluyen el Desayuno Buffet Gourmet preparado al momento por nuestros chefs con ingredientes orgánicos.'
      }
    ]
  },
  car: {
    id: 'car',
    name: 'Concesionario / Autos Deportivos',
    emoji: '🚗',
    title: 'Siente la Potencia, Conduce la Distinción',
    subtitle: 'Venta de vehículos exóticos, superdeportivos y blindados premium.',
    description: 'La ingeniería automotriz más avanzada al alcance de tu mano. Modelos seleccionados con configuraciones únicas de fábrica, garantía internacional extendida y un servicio posventa de taller de precisión técnica.',
    ctaText: 'Agendar Test Drive Privado',
    whatsappMessage: 'Hola, me gustaría agendar una prueba de manejo para la línea de superdeportivos.',
    colors: {
      primary: '#111115',
      secondary: '#22222a',
      accent: '#ef233c',
      accentMuted: 'rgba(239, 35, 60, 0.15)',
      text: '#fafafa',
      gradient: 'from-[#111115] via-[#22222a] to-[#111115]'
    },
    servicesTitle: 'Nuestros Servicios de Automoción exótica',
    services: [
      {
        title: 'Superdeportivos en Stock',
        description: 'Vehículos con prestaciones de circuito homologados para calle de marcas legendarias listos para entrega.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Financiación Corporativa Preferencial',
        description: 'Líneas de leasing y crédito estructuradas a tasas preferenciales con entidades financieras aliadas.',
        iconName: 'TrendingUp'
      },
      {
        title: 'Taller de Precisión Certificado',
        description: 'Mantenimiento mecánico por ingenieros especializados con repuestos 100% originales e importados.',
        iconName: 'Wrench'
      }
    ],
    testimonials: [
      {
        name: 'Javier Restrepo',
        role: 'Coleccionista de Autos',
        company: 'Socio de Marca',
        quote: 'La transparencia en la importación de mi superdeportivo fue absoluta. La configuración exacta de fibra de carbono es una locura.',
        rating: 5,
        avatarInitials: 'JR'
      },
      {
        name: 'Andrea Cardona',
        role: 'Compradora VIP',
        company: 'Línea de Rendimiento',
        quote: 'El taller trata los vehículos con un nivel de cuidado que raya en la obsesión médica. Muy satisfecha con el servicio posventa.',
        rating: 5,
        avatarInitials: 'AC'
      }
    ],
    faqs: [
      {
        question: '¿Los vehículos importados cuentan con homologación nacional?',
        answer: 'Sí, todos nuestros autos se importan con cumplimiento riguroso de normatividad aduanera, emisiones y ficha técnica homologada para libre circulación.'
      },
      {
        question: '¿Aceptan mi vehículo actual como parte de pago?',
        answer: 'Efectuamos peritaje técnico y avalúo comercial sin costo para tomar tu vehículo actual de gama media-alta como parte de pago para tu nuevo deportivo.'
      }
    ]
  },
  ecommerce: {
    id: 'ecommerce',
    name: 'Tienda Online / E-Commerce',
    emoji: '🛒',
    title: 'Dispositivos Tecnológicos que Definen el Futuro',
    subtitle: 'Electrónica de consumo, hardware premium y envíos ultra-rápidos.',
    description: 'La tienda de tecnología preferida por los entusiastas del diseño y la ingeniería. Compra monitores minimalistas, periféricos de alta precisión y wearables inteligentes con empaques ecológicos de alta seguridad.',
    ctaText: 'Ver Colección del Futuro',
    whatsappMessage: 'Hola, tengo dudas sobre el proceso de compra de los artículos tecnológicos.',
    colors: {
      primary: '#050212',
      secondary: '#0f092e',
      accent: '#6366f1',
      accentMuted: 'rgba(99, 102, 241, 0.15)',
      text: '#fafafd',
      gradient: 'from-[#050212] via-[#0f092e] to-[#050212]'
    },
    servicesTitle: 'Nuestras Garantías de Compra',
    services: [
      {
        title: 'Envíos en 24 Horas Gratis',
        description: 'Logística de primer nivel con empaques acolchados para que tus artículos de valor lleguen intactos en un día.',
        iconName: 'Truck'
      },
      {
        title: 'Garantía Total de 2 Años',
        description: 'Cambio inmediato de producto sin papeleos ni esperas técnicas ante fallas del fabricante de hardware.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Soporte Técnico de por Vida',
        description: 'Equipo de ingenieros listos para asistirte en la configuración inicial de tus dispositivos inteligentes.',
        iconName: 'Wrench'
      }
    ],
    testimonials: [
      {
        name: 'Guillermo Giraldo',
        role: 'Desarrollador Senior',
        company: 'Estudio de Código',
        quote: 'El teclado mecánico y el brazo articulado para monitor que compré tienen una solidez estructural bestial. Entrega en 18 horas.',
        rating: 5,
        avatarInitials: 'GG'
      },
      {
        name: 'Mónica Suárez',
        role: 'Diseñadora UI/UX',
        company: 'Suscripción Tech',
        quote: 'El embalaje de los productos es de un minimalismo increíble. Se nota el esmero por la experiencia del unboxing.',
        rating: 5,
        avatarInitials: 'MS'
      }
    ],
    faqs: [
      {
        question: '¿Cuáles son las opciones de pago de la tienda?',
        answer: 'Aceptamos todas las tarjetas de crédito nacionales e internacionales, pagos vía PSE, transferencias directas y pago contra entrega en ciudades principales.'
      },
      {
        question: '¿Puedo solicitar la devolución si no me gusta?',
        answer: 'Por supuesto. Contamos con una política de satisfacción total de 30 días. Si no estás conforme con tu compra, la devuelves gratis y te devolvemos tu dinero.'
      }
    ]
  },
  academy: {
    id: 'academy',
    name: 'Academia / Cursos Online',
    emoji: '📚',
    title: 'Domina las Habilidades Más Demandadas del Mundo',
    subtitle: 'Educación interactiva de vanguardia, mentores de élite y proyectos reales.',
    description: 'No más videos aburridos grabados en baja calidad. Aprende desarrollo de software, diseño de interfaces y marketing de crecimiento con clases cortas y de alta densidad de información estructurada en proyectos prácticos.',
    ctaText: 'Iniciar Ruta de Aprendizaje',
    whatsappMessage: 'Hola, me gustaría recibir más información sobre el programa de becas académicas.',
    colors: {
      primary: '#09031a',
      secondary: '#160833',
      accent: '#8b5cf6',
      accentMuted: 'rgba(139, 92, 246, 0.15)',
      text: '#faf9fe',
      gradient: 'from-[#09031a] via-[#160833] to-[#09031a]'
    },
    servicesTitle: 'Nuestro Formato de Enseñanza',
    services: [
      {
        title: 'Mentoría 1-a-1 Quincenal',
        description: 'Sesiones privadas con ingenieros y diseñadores de startups de Silicon Valley para resolver dudas de tu portafolio.',
        iconName: 'Users'
      },
      {
        title: 'Certificaciones Reales Blockchain',
        description: 'Certificados emitidos en la blockchain con valor legal, imposibles de falsificar y verificables por reclutadores.',
        iconName: 'Award'
      },
      {
        title: 'Comunidad de Crecimiento Privada',
        description: 'Acceso a un canal privado de Discord con vacantes de empleo exclusivas, hackathons semanales y feedback de código.',
        iconName: 'MessageSquare'
      }
    ],
    testimonials: [
      {
        name: 'Andrés Felipe Soler',
        role: 'Desarrollador Frontend',
        company: 'Stripe Co',
        quote: 'Gracias a la ruta de desarrollo de software conseguí empleo remoto en dólares en menos de 5 meses. El material de apoyo es soberbio.',
        rating: 5,
        avatarInitials: 'AS'
      },
      {
        name: 'Paula Valentina',
        role: 'Diseñadora de Producto',
        company: 'Ruta Creativa',
        quote: 'La revisión semanal de portafolio por mentores activos en la industria fue lo que me permitió pasar de junior a senior.',
        rating: 5,
        avatarInitials: 'PV'
      }
    ],
    faqs: [
      {
        question: '¿Necesito conocimientos previos?',
        answer: 'Nuestros programas están estructurados en módulos de nivelación inicial desde cero. Solo necesitas disciplina, una computadora y conexión a internet.'
      },
      {
        question: '¿Cuentan con bolsa de empleo activa?',
        answer: 'Sí, tenemos convenios con más de 120 empresas tecnológicas en Latinoamérica y Estados Unidos que reclutan talentos directamente de nuestra plataforma.'
      }
    ]
  }
}
