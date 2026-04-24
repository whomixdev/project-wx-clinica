/* ====================================
   PROJECT WXJ — JAVASCRIPT PREMIUM
   Centro Clínico de Alta Gama
   ==================================== */

'use strict';

// ===== LOADER Y AVISO DE BIENVENIDA =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    document.body.style.overflow = '';
    initReveal();
    initStats();

    // ANUNCIO DE NOVEDADES Y ADVERTENCIA - DISEÑO DE WHOMIX WX
    setTimeout(() => {
      openModal('promoModal');
    }, 500);
    
  }, 1800);
});

document.body.style.overflow = 'hidden';

// ===== DATOS DE SERVICIOS =====
const serviciosData = [
  {
    id: 1, cat: 'general', icon: '🩺', color: 'cat-general',
    nombre: 'Medicina General',
    desc: 'Atención integral para adultos y adultos mayores. Diagnóstico, tratamiento de enfermedades comunes, control de presión, glucosa y seguimiento preventivo.',
  },
  {
    id: 2, cat: 'especialidad', icon: '👶', color: 'cat-especialidad',
    nombre: 'Pediatría',
    desc: 'Cuidado médico especializado para bebés, niños y adolescentes. Control de crecimiento, vacunación, enfermedades respiratorias y atención de urgencias pediátricas.',
  },
  {
    id: 3, cat: 'especialidad', icon: '🫀', color: 'cat-especialidad',
    nombre: 'Cardiología',
    desc: 'Evaluación y tratamiento de enfermedades del corazón. Electrocardiograma, ecocardiografía, Holter, prueba de esfuerzo y manejo de hipertensión arterial.',
  },
  {
    id: 4, cat: 'especialidad', icon: '🌸', color: 'cat-especialidad',
    nombre: 'Ginecología',
    desc: 'Atención especializada en salud femenina. Papanicolaou, ecografías, control hormonal, tratamiento de infecciones y asesoría en planificación familiar.',
  },
  {
    id: 5, cat: 'especialidad', icon: '🤱', color: 'cat-especialidad',
    nombre: 'Obstetricia',
    desc: 'Acompañamiento médico durante el embarazo, parto y puerperio. Control prenatal, ecografías obstétricas y preparación integral para el nacimiento.',
  },
  {
    id: 6, cat: 'especialidad', icon: '🧠', color: 'cat-especialidad',
    nombre: 'Neurología',
    desc: 'Diagnóstico y tratamiento de enfermedades del sistema nervioso. Migrañas, epilepsia, neuropatías, Alzheimer y evaluaciones electroencefalográficas.',
  },
  {
    id: 7, cat: 'especialidad', icon: '🦴', color: 'cat-especialidad',
    nombre: 'Traumatología',
    desc: 'Tratamiento de lesiones óseas, articulares y musculares. Fracturas, luxaciones, lesiones deportivas, artroscopia y rehabilitación postquirúrgica.',
  },
  {
    id: 8, cat: 'especialidad', icon: '🦷', color: 'cat-especialidad',
    nombre: 'Odontología',
    desc: 'Atención dental completa: limpieza, caries, endodoncia, ortodoncia, implantes y blanqueamiento dental con tecnología digital avanzada.',
  },
  {
    id: 9, cat: 'bienestar', icon: '🧘', color: 'cat-bienestar',
    nombre: 'Psicología',
    desc: 'Evaluación y apoyo psicológico para manejo del estrés, ansiedad, depresión, trastornos del sueño y terapia familiar o de pareja.',
  },
  {
    id: 10, cat: 'bienestar', icon: '🥗', color: 'cat-bienestar',
    nombre: 'Nutrición',
    desc: 'Planes alimenticios personalizados para control de peso, manejo de diabetes, colesterol, y nutrición deportiva o en etapas especiales de la vida.',
  },
  {
    id: 11, cat: 'especialidad', icon: '👁️', color: 'cat-especialidad',
    nombre: 'Oftalmología',
    desc: 'Evaluación de la visión, diagnóstico de cataratas, glaucoma, miopía y cirugía refractiva con equipos de última generación.',
  },
  {
    id: 12, cat: 'especialidad', icon: '🌿', color: 'cat-especialidad',
    nombre: 'Dermatología',
    desc: 'Tratamiento de enfermedades de la piel, acné, psoriasis, dermatitis, lunares, hongos y procedimientos estéticos dermatológicos.',
  },
  {
    id: 13, cat: 'especialidad', icon: '⚗️', color: 'cat-especialidad',
    nombre: 'Endocrinología',
    desc: 'Manejo de trastornos hormonales: diabetes, hipotiroidismo, hipertiroidismo, obesidad hormonal, y enfermedades suprarrenales.',
  },
  {
    id: 14, cat: 'especialidad', icon: '🫁', color: 'cat-especialidad',
    nombre: 'Urología',
    desc: 'Diagnóstico y tratamiento de enfermedades del tracto urinario, próstata, riñón, vejiga e infecciones urinarias en hombres y mujeres.',
  },
  {
    id: 15, cat: 'especialidad', icon: '🫃', color: 'cat-especialidad',
    nombre: 'Gastroenterología',
    desc: 'Evaluación del aparato digestivo: endoscopía, colonoscopía, tratamiento de úlceras, gastritis, colon irritable y enfermedades hepáticas.',
  },
  {
    id: 16, cat: 'bienestar', icon: '💪', color: 'cat-bienestar',
    nombre: 'Rehabilitación Física',
    desc: 'Terapia física y rehabilitación para recuperación postquirúrgica, lesiones deportivas, dolor lumbar y mejora de movilidad funcional.',
  },
  {
    id: 17, cat: 'diagnostico', icon: '🔬', color: 'cat-diagnostico',
    nombre: 'Laboratorio Clínico',
    desc: 'Análisis completos de sangre, orina, microbiología, hormonas, marcadores tumorales y pruebas especializadas con resultados en 24-48 horas.',
  },
  {
    id: 18, cat: 'diagnostico', icon: '🩻', color: 'cat-diagnostico',
    nombre: 'Imágenes Diagnósticas',
    desc: 'Radiografías digitales, ecografías, tomografías, resonancias magnéticas y mamografías digitales para un diagnóstico preciso y rápido.',
  },
  {
    id: 19, cat: 'prevencion', icon: '🏭', color: 'cat-prevencion',
    nombre: 'Medicina Ocupacional',
    desc: 'Exámenes pre-empleo, anuales y de retiro. Evaluación de aptitud para el trabajo, salud auditiva, visual y certificados médicos laborales.',
  },
  {
    id: 20, cat: 'general', icon: '💻', color: 'cat-general',
    nombre: 'Telemedicina',
    desc: 'Consultas médicas virtuales desde tu hogar. Atención por videollamada con médicos certificados, recetas digitales y seguimiento en línea.',
  },
  {
    id: 21, cat: 'urgencia', icon: '🚨', color: 'cat-urgencia',
    nombre: 'Urgencias y Emergencias',
    desc: 'Atención inmediata las 24 horas del día, 7 días a la semana. Traumatismos, dolores agudos, reacciones alérgicas y estabilización de emergencias.',
  },
  {
    id: 22, cat: 'prevencion', icon: '💉', color: 'cat-prevencion',
    nombre: 'Vacunación y Prevención',
    desc: 'Programa completo de vacunación para niños, adultos y viajeros. Aplicación de vacunas contra influenza, neumococo, hepatitis y más.',
  },
];

// ===== DATOS DE STAFF MÉDICO =====
const staffData = [
  {
    nombre: 'Dra. Carmen Villanueva', esp: 'Cardióloga Intervencionista',
    foto: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
    horario: 'Lun - Vie: 8am - 2pm',
    desc: 'Especialista en cardiología con más de 15 años de experiencia. Fellow del American College of Cardiology.',
    badge: '✔ Disponible hoy',
  },
  {
    nombre: 'Dr. Roberto Salinas', esp: 'Neurólogo Clínico',
    foto: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
    horario: 'Mar - Sáb: 9am - 3pm',
    desc: 'Experto en enfermedades del sistema nervioso central y periférico. Formación en Johns Hopkins University.',
    badge: '✔ Disponible hoy',
  },
  {
    nombre: 'Dra. Lucía Fernández', esp: 'Pediatra Neonatóloga',
    foto: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
    horario: 'Lun - Vie: 7am - 1pm',
    desc: 'Especialista en cuidados intensivos neonatales y pediatría general. Atención cálida y dedicada a los más pequeños.',
    badge: '✔ Disponible hoy',
  },
  {
    nombre: 'Dr. Marco Herrera', esp: 'Traumatólogo y Ortopedista',
    foto: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80',
    horario: 'Lun - Jue: 10am - 4pm',
    desc: 'Especialista en cirugía articular y deportiva. Técnicas mínimamente invasivas y rehabilitación integral.',
    badge: '⏰ Próxima cita: Mañana',
  },
  {
    nombre: 'Dra. Ana Ramos', esp: 'Ginecóloga y Obstetra',
    foto: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=400&q=80',
    horario: 'Mié - Dom: 8am - 2pm',
    desc: 'Con 12 años de experiencia en salud reproductiva femenina. Enfoque integral y empático con cada paciente.',
    badge: '✔ Disponible hoy',
  },
  {
    nombre: 'Dr. Jorge Castillo', esp: 'Gastroenterólogo',
    foto: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80',
    horario: 'Lun - Vie: 11am - 5pm',
    desc: 'Especialista en patologías digestivas y endoscopía diagnóstica y terapéutica. Miembro de la ASGE.',
    badge: '✔ Disponible hoy',
  },
  {
    nombre: 'Dra. Sofía Torres', esp: 'Dermatóloga Clínica',
    foto: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&q=80',
    horario: 'Mar - Sáb: 10am - 4pm',
    desc: 'Especialista en dermatología clínica y estética. Tratamientos con tecnología láser de última generación.',
    badge: '⏰ Próxima cita: Mañana',
  },
  {
    nombre: 'Dr. Felipe Mendoza', esp: 'Endocrinólogo',
    foto: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80',
    horario: 'Lun - Vie: 9am - 1pm',
    desc: 'Experto en diabetes, tiroides y trastornos metabólicos. Tratamiento personalizado y seguimiento continuo.',
    badge: '✔ Disponible hoy',
  },
];

// ===== DATOS DE SEDES =====
const sedesData = [
  {
    nombre: 'PROJECT WX Lima Centro', region: 'lima',
    ciudad: 'Lima Centro', dir: 'Av. Arequipa 1580, Lince',
    horario: 'Lun - Dom: 6am - 10pm', tipo: 'Multiespecialidad',
    tel: '(01) 610-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Miraflores', region: 'lima',
    ciudad: 'Miraflores', dir: 'Av. Pardo 640, Miraflores',
    horario: '24 horas / 7 días', tipo: 'Urgencias + Especialidades',
    tel: '(01) 610-2000', status: '24h', statusLabel: '24 Horas',
  },
  {
    nombre: 'PROJECT WX San Isidro', region: 'lima',
    ciudad: 'San Isidro', dir: 'Av. Conquistadores 1080, San Isidro',
    horario: 'Lun - Sáb: 7am - 9pm', tipo: 'Premium Multiespecialidad',
    tel: '(01) 610-3000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Lima Norte', region: 'lima',
    ciudad: 'Los Olivos', dir: 'Av. Universitaria 3580, Los Olivos',
    horario: 'Lun - Dom: 7am - 9pm', tipo: 'Multiespecialidad',
    tel: '(01) 610-4000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Lima Sur', region: 'lima',
    ciudad: 'Chorrillos', dir: 'Av. Defensores del Morro 1200, Chorrillos',
    horario: 'Lun - Dom: 7am - 9pm', tipo: 'Multiespecialidad',
    tel: '(01) 610-5000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Lima Este', region: 'lima',
    ciudad: 'Santa Anita', dir: 'Av. Las Torres 820, Santa Anita',
    horario: 'Lun - Sáb: 8am - 8pm', tipo: 'Multiespecialidad',
    tel: '(01) 610-6000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Arequipa', region: 'sur',
    ciudad: 'Arequipa', dir: 'Av. Ejército 610, Cayma',
    horario: 'Lun - Dom: 7am - 9pm', tipo: 'Multiespecialidad',
    tel: '(054) 250-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Trujillo', region: 'norte',
    ciudad: 'Trujillo', dir: 'Av. América Norte 1900, Trujillo',
    horario: 'Lun - Sáb: 7am - 8pm', tipo: 'Especialidades',
    tel: '(044) 280-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Chiclayo', region: 'norte',
    ciudad: 'Chiclayo', dir: 'Av. Balta 820, Chiclayo',
    horario: 'Lun - Sáb: 8am - 8pm', tipo: 'Multiespecialidad',
    tel: '(074) 270-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Piura', region: 'norte',
    ciudad: 'Piura', dir: 'Av. Loreto 640, Piura',
    horario: 'Lun - Sáb: 7am - 7pm', tipo: 'Multiespecialidad',
    tel: '(073) 300-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Cusco', region: 'sur',
    ciudad: 'Cusco', dir: 'Av. La Cultura 1300, San Sebastián',
    horario: 'Lun - Sáb: 8am - 8pm', tipo: 'Especialidades',
    tel: '(084) 250-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Huancayo', region: 'sur',
    ciudad: 'Huancayo', dir: 'Jr. Ancash 890, El Tambo',
    horario: 'Lun - Sáb: 8am - 7pm', tipo: 'Multiespecialidad',
    tel: '(064) 210-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Iquitos', region: 'oriente',
    ciudad: 'Iquitos', dir: 'Av. La Marina 1800, Punchana',
    horario: 'Lun - Sáb: 8am - 6pm', tipo: 'Multiespecialidad',
    tel: '(065) 240-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Tacna', region: 'sur',
    ciudad: 'Tacna', dir: 'Av. Bolognesi 1020, Tacna',
    horario: 'Lun - Sáb: 8am - 7pm', tipo: 'Especialidades',
    tel: '(052) 240-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
  {
    nombre: 'PROJECT WX Puno', region: 'sur',
    ciudad: 'Puno', dir: 'Jr. Moquegua 450, Puno',
    horario: 'Lun - Sáb: 8am - 6pm', tipo: 'Multiespecialidad',
    tel: '(051) 360-1000', status: 'open', statusLabel: 'Abierto ahora',
  },
];

// ===== DATOS DE PLANES =====
const planesData = [
  {
    nombre: 'Esencial', title: 'Básico', icon: '🌱', precio: '89', featured: false,
    beneficios: [
      'Consulta médica general mensual',
      'Descuento 20% en especialidades',
      'Laboratorio básico incluido',
      'Acceso a telemedicina',
      'App de salud personal',
    ],
  },
  {
    nombre: 'Familiar', title: 'Familia Plus', icon: '👨‍👩‍👧‍👦', precio: '199', featured: false,
    beneficios: [
      'Hasta 4 beneficiarios',
      'Consultas ilimitadas de emergencia',
      'Pediatría incluida',
      'Descuento 30% en especialidades',
      'Laboratorio completo mensual',
      'Telemedicina 24/7',
    ],
  },
  {
    nombre: 'Preventivo', title: 'Prevención Total', icon: '🛡️', precio: '149', featured: true,
    beneficios: [
      'Chequeo médico completo anual',
      '2 Consultas especializadas/mes',
      'Vacunación preventiva incluida',
      'Ecografía semestral',
      'Nutrición y bienestar',
      'Laboratorio trimestral',
      'App premium de salud',
    ],
  },
  {
    nombre: 'Plus', title: 'Clínica Plus', icon: '⭐', precio: '269', featured: false,
    beneficios: [
      'Consultas ilimitadas (todas las áreas)',
      'Laboratorio sin restricciones',
      'Cirugías electivas incluidas',
      'Imágenes diagnósticas incluidas',
      'Hospitalización básica',
      'Cobertura en todas las sedes',
    ],
  },
  {
    nombre: 'Premium', title: 'Premium VIP', icon: '👑', precio: '399', featured: false,
    beneficios: [
      'Cobertura médica total',
      'Atención domiciliaria',
      'Médico de cabecera asignado',
      'Prioridad en todas las citas',
      'Hospitalización completa',
      'Acceso a sala VIP',
      'Gestión de referencias al exterior',
    ],
  },
];

// ===== DATOS DE NOTICIAS =====
const noticiasData = [
  {
    cat: 'Salud Infantil',
    img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
    titulo: 'Claves para el desarrollo saludable de tu bebé en el primer año de vida',
    resumen: 'Los primeros 12 meses son cruciales para el desarrollo neurológico y físico. Conoce los hitos del desarrollo y cómo acompañar a tu bebé en esta etapa.',
    fecha: '15 Nov 2024',
  },
  {
    cat: 'Cardiología',
    img: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=80',
    titulo: 'Cómo mantener tu corazón saludable: hábitos que hacen la diferencia',
    resumen: 'La enfermedad cardiovascular sigue siendo la principal causa de mortalidad. Descubre qué hábitos diarios pueden transformar la salud de tu corazón.',
    fecha: '10 Nov 2024',
  },
  {
    cat: 'Nutrición',
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    titulo: 'Dieta antiinflamatoria: el poder de los alimentos para combatir enfermedades',
    resumen: 'La inflamación crónica es la base de muchas enfermedades modernas. Aprende qué alimentos debes incorporar y cuáles evitar para vivir mejor.',
    fecha: '05 Nov 2024',
  },
  {
    cat: 'Salud Mental',
    img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    titulo: 'Ansiedad en el trabajo: señales de alerta y estrategias para manejarla',
    resumen: 'El estrés laboral afecta a más del 60% de los adultos. Nuestros psicólogos comparten técnicas efectivas y accesibles para recuperar el equilibrio.',
    fecha: '01 Nov 2024',
  },
  {
    cat: 'Maternidad',
    img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80',
    titulo: 'Control prenatal: todo lo que debes saber en cada trimestre del embarazo',
    resumen: 'Un control prenatal adecuado es fundamental para el bienestar de madre e hijo. Conoce las consultas clave, exámenes y cuidados en cada etapa.',
    fecha: '25 Oct 2024',
  },
  {
    cat: 'Prevención',
    img: 'https://images.unsplash.com/photo-1599045118108-bf9954418b76?w=600&q=80',
    titulo: 'Chequeo médico anual: por qué es la mejor inversión para tu salud',
    resumen: 'Detectar enfermedades a tiempo puede salvar vidas. Conoce qué exámenes debes realizarte según tu edad, sexo y factores de riesgo.',
    fecha: '20 Oct 2024',
  },
];

// ===== RENDER SERVICIOS =====
function renderServicios(filtro = 'all') {
  const grid = document.getElementById('serviciosGrid');
  if (!grid) return;

  const filtered = filtro === 'all' ? serviciosData : serviciosData.filter(s => s.cat === filtro);

  grid.innerHTML = filtered.map((s, i) => `
    <div class="servicio-card reveal" style="animation-delay: ${i * 0.06}s">
      <span class="servicio-cat ${s.color}">${catLabels[s.cat] || s.cat}</span>
      <div class="servicio-icon">${s.icon}</div>
      <h3>${s.nombre}</h3>
      <p>${s.desc}</p>
      <div class="servicio-actions">
        <button class="btn-primary btn-sm btn-cyan" onclick="openModal('citaModal')">
          <i class="fas fa-calendar-plus"></i> Agendar
        </button>
        <button class="btn-outline btn-sm" onclick="showToast('Info', 'Página de ${s.nombre} próximamente disponible.')">
          Saber más
        </button>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 50);
}

const catLabels = {
  general: 'Atención General',
  especialidad: 'Especialidad',
  diagnostico: 'Diagnóstico',
  bienestar: 'Bienestar',
  urgencia: 'Urgencias',
  prevencion: 'Prevención',
};

// ===== RENDER STAFF =====
function renderStaff() {
  const grid = document.getElementById('staffGrid');
  if (!grid) return;

  grid.innerHTML = staffData.map((d, i) => `
    <div class="staff-card reveal" style="animation-delay: ${i * 0.08}s">
      <div class="staff-photo">
        <img src="${d.foto}" alt="${d.nombre}" loading="lazy" />
        <div class="staff-overlay">
          <div class="staff-overlay-content">
            <span>${d.horario}</span>
            <button class="btn-primary btn-sm" onclick="openModal('citaModal')">
              <i class="fas fa-calendar-plus"></i> Agendar cita
            </button>
          </div>
        </div>
      </div>
      <div class="staff-info">
        <h3>${d.nombre}</h3>
        <div class="staff-specialty">${d.esp}</div>
        <span class="staff-badge"><i class="fas fa-check-circle"></i> ${d.badge}</span>
        <p>${d.desc}</p>
        <div class="staff-schedule"><i class="fas fa-clock"></i> ${d.horario}</div>
      </div>
    </div>
  `).join('');
}

// ===== RENDER SEDES =====
function renderSedes(region = 'all') {
  const grid = document.getElementById('sedesGrid');
  if (!grid) return;

  const filtered = region === 'all' ? sedesData : sedesData.filter(s => s.region === region);

  grid.innerHTML = filtered.map((s, i) => `
    <div class="sede-card reveal" style="animation-delay: ${i * 0.05}s">
      <div class="sede-header">
        <div class="sede-name-area">
          <h3>${s.nombre}</h3>
          <span>${s.ciudad}</span>
        </div>
        <span class="sede-status status-${s.status}">${s.statusLabel}</span>
      </div>
      <div class="sede-body">
        <div class="sede-detail"><i class="fas fa-map-marker-alt"></i><span>${s.dir}</span></div>
        <div class="sede-detail"><i class="fas fa-clock"></i><span>${s.horario}</span></div>
        <div class="sede-detail"><i class="fas fa-stethoscope"></i><span>${s.tipo}</span></div>
        <div class="sede-detail"><i class="fas fa-phone"></i><span>${s.tel}</span></div>
        <div class="sede-actions">
          <button class="btn-primary btn-sm" onclick="openModal('citaModal')">
            <i class="fas fa-calendar-plus"></i> Agendar
          </button>
          <button class="btn-outline btn-sm" onclick="showToast('Sede', 'Detalles de ${s.nombre} próximamente.')">
            Ver detalles
          </button>
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 50);
}

// ===== RENDER PLANES =====
function renderPlanes() {
  const grid = document.getElementById('planesGrid');
  if (!grid) return;

  grid.innerHTML = planesData.map((p, i) => `
    <div class="plan-card ${p.featured ? 'featured' : ''} reveal" style="animation-delay: ${i * 0.1}s">
      ${p.featured ? '<div class="plan-badge">⭐ Más popular</div>' : ''}
      <div class="plan-icon">${p.icon}</div>
      <div class="plan-name">${p.nombre}</div>
      <div class="plan-title">${p.title}</div>
      <div class="plan-price">
        <span class="currency">S/</span>
        <span class="price">${p.precio}</span>
        <span class="period">/mes</span>
      </div>
      <hr class="plan-divider" />
      <ul class="plan-features">
        ${p.beneficios.map(b => `<li><i class="fas fa-check"></i>${b}</li>`).join('')}
      </ul>
      <div class="plan-cta">
        ${p.featured
          ? `<button class="btn-primary" onclick="openPagoModal('${p.nombre}', '${p.precio}')"><i class="fas fa-star"></i> Elegir este plan</button>`
          : `<button class="btn-outline" onclick="openPagoModal('${p.nombre}', '${p.precio}')">Seleccionar plan</button>`
        }
      </div>
    </div>
  `).join('');
}

// ===== RENDER NOTICIAS =====
function renderNoticias() {
  const grid = document.getElementById('noticiasGrid');
  if (!grid) return;

  grid.innerHTML = noticiasData.map((n, i) => `
    <div class="noticia-card reveal" style="animation-delay: ${i * 0.08}s">
      <div class="noticia-img">
        <img src="${n.img}" alt="${n.titulo}" loading="lazy" />
        <span class="noticia-cat">${n.cat}</span>
      </div>
      <div class="noticia-body">
        <div class="noticia-meta">
          <span><i class="fas fa-calendar"></i> ${n.fecha}</span>
          <span><i class="fas fa-user-md"></i> Especialista WX</span>
        </div>
        <h3>${n.titulo}</h3>
        <p>${n.resumen}</p>
        <button class="btn-link" style="padding:0;" onclick="abrirNoticia(${i})">
          Leer artículo <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `).join('');
}

// ===== INIT PARTICLES - DISEÑO DE WHOMIX WX =====
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 3;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.3 + 0.1};
    `;
    container.appendChild(p);
  }
}

// ===== SCROLL REVEAL - DISEÑO DE WHOMIX WX =====
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== CONTADOR ESTADÍSTICAS =====
function initStats() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };
    update();
  });
}

// ===== NAVBAR SCROLL - DISEÑO DE WHOMIX WX =====
function initNavbar() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 80);

    const backToTop = document.getElementById('backToTop');
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 300);
  });
}

// ===== HAMBURGER MENU - DISEÑO DE WHOMIX WX =====
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    menu.classList.toggle('open');

    if (menu.classList.contains('open')) {
      const actions = document.querySelector('.nav-actions');
      if (actions && !menu.querySelector('.nav-actions')) {
        const clone = actions.cloneNode(true);
        menu.appendChild(clone);
      }
    }
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      menu.classList.remove('open');
    });
  });
}

// ===== ACTIVE NAV LINK - DISEÑO DE WHOMIX WX =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu > li > a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  });
}

// ===== FILTERS =====
function initFilters() {
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderServicios(btn.getAttribute('data-cat'));
      setTimeout(initReveal, 100);
    });
  });

  document.querySelectorAll('[data-region]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-region]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSedes(btn.getAttribute('data-region'));
      setTimeout(initReveal, 100);
    });
  });
}

// ===== MODAL Y FUNCIONES - DISEÑO DE WHOMIX WX =====
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  setTimeout(() => openModal(toId), 300);
}

function openPagoModal(nombre, precio) {
  document.getElementById('pagoPlanNombre').value = nombre;
  document.getElementById('pagoPlanPrecio').value = precio;
  document.getElementById('pagoPlanDesc').textContent = `Estás adquiriendo el Plan ${nombre} por S/ ${precio} al mes.`;
  document.getElementById('pagoBtnMonto').textContent = `S/ ${precio}`;
  openModal('pagoModal');
}

function abrirNoticia(index) {
  const n = noticiasData[index];
  document.getElementById('noticiaModalImg').src = n.img;
  document.getElementById('noticiaModalCat').textContent = n.cat;
  document.getElementById('noticiaModalTitulo').textContent = n.titulo;
  document.getElementById('noticiaModalFecha').textContent = n.fecha;
  document.getElementById('noticiaModalResumen').textContent = n.resumen;
  openModal('noticiaModal');
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});

// ===== TOGGLE PASSWORD =====
function togglePassword(id) {
  const input = document.getElementById(id);
  if (!input) return;
  const btn = input.nextElementSibling;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
  } else {
    input.type = 'password';
    if (btn) btn.innerHTML = '<i class="fas fa-eye"></i>';
  }
}

// ===== INTEGRACIÓN CON FORMSPREE Y ANIMACIONES - DISEÑO DE WHOMIX WX =====
function submitForm(e, type) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
  btn.disabled = true;

  const forFormspree = ['cita', 'trabaja', 'reclamo', 'pago', 'recover'];

  if (forFormspree.includes(type)) {
    const formData = new FormData(form);
    
    fetch('https://formspree.io/f/xeevrzlo', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        if (type === 'pago') {
          mostrarAnimacionPago(form, btn, originalText);
        } else {
          showSuccessState(btn, originalText, form, type);
        }
      } else {
        showToast('Error', 'Hubo un problema al enviar. Inténtalo más tarde.');
        resetButton(btn, originalText);
      }
    }).catch(error => {
      showToast('Error', 'Hubo un problema de conexión.');
      resetButton(btn, originalText);
    });

  } else {
    setTimeout(() => {
      showSuccessState(btn, originalText, form, type);
    }, 1500);
  }
}

function cambiarMetodoPago() {
  const metodo = document.getElementById('metodoPagoSelect').value;
  
  document.getElementById('metodo-tarjeta').style.display = metodo === 'Tarjeta' ? 'block' : 'none';
  document.getElementById('metodo-paypal').style.display = metodo === 'PayPal' ? 'block' : 'none';
  document.getElementById('metodo-yape').style.display = metodo === 'Yape_Plin' ? 'block' : 'none';

  document.querySelectorAll('#metodo-tarjeta input').forEach(i => i.required = (metodo === 'Tarjeta'));
  document.querySelectorAll('#metodo-paypal input').forEach(i => i.required = (metodo === 'PayPal'));
  document.querySelectorAll('#metodo-yape input').forEach(i => i.required = (metodo === 'Yape_Plin'));
}

function mostrarAnimacionPago(form, btn, originalText) {
  const metodo = form.querySelector('#metodoPagoSelect').value;
  const overlay = document.getElementById('pagoAnimacion');
  
  let iconHtml = '';
  let textHtml = '';

  if (metodo === 'Tarjeta') {
    iconHtml = '<i class="fas fa-check-circle anim-icon anim-tarjeta"></i>';
    textHtml = 'Transferencia Realizada';
  } else if (metodo === 'PayPal') {
    iconHtml = '<i class="fab fa-paypal anim-icon anim-paypal"></i>';
    textHtml = 'Pago Procesado con PayPal';
  } else if (metodo === 'Yape_Plin') {
    iconHtml = '<i class="fas fa-mobile-alt anim-icon anim-yape"></i>';
    textHtml = '¡Operación Exitosa!';
  }

  overlay.innerHTML = `
    ${iconHtml}
    <h2 style="color:var(--blue-deep); margin-top:15px; font-family:var(--font-display);">${textHtml}</h2>
    <p style="color:var(--gray-600); margin-top:5px;">Generando tu comprobante y enviando correo...</p>
  `;
  
  overlay.classList.add('active');

  setTimeout(() => {
    overlay.classList.remove('active');
    showSuccessState(btn, originalText, form, 'pago');
  }, 3200);
}

function showSuccessState(btn, originalText, form, type) {
  btn.innerHTML = '<i class="fas fa-check"></i> ¡Listo!';
  btn.style.background = 'linear-gradient(135deg, #06D6A0, #2EC4B6)';

  const messages = {
    cita: { title: '¡Cita agendada!', msg: 'Tus datos fueron enviados a Project WX. ¡Te avisaremos en breve!' },
    login: { title: '¡Bienvenido!', msg: 'Accediendo a tu cuenta PROJECT WX.' },
    register: { title: '¡Cuenta creada!', msg: 'Revisa tu correo para activar tu cuenta.' },
    trabaja: { title: '¡Postulación exitosa!', msg: 'Tus datos y CV fueron enviados Project WX. ¡Te avisaremos en breve!' },
    reclamo: { title: '¡Reclamo registrado!', msg: 'La información fue enviada a Project WX. ¡Te avisaremos en breve!' },
    pago: { title: '¡Compra exitosa!', msg: 'El pago no se ah realizado ya que es una pagina de prueba, ¡Buen día!' },
    recover: { title: '¡Solicitud enviada!', msg: 'La solicitud de recuperación de la contraseña no se envio a ningun lado, es una prueba.' },
  };

  const info = messages[type] || { title: '¡Enviado!', msg: 'Solicitud procesada correctamente.' };
  showToast(info.title, info.msg);

  setTimeout(() => {
    const modal = form.closest('.modal-overlay');
    if (modal) closeModal(modal.id);
    form.reset();
    resetButton(btn, originalText);
  }, 2000);
}

function resetButton(btn, originalText) {
  btn.innerHTML = originalText;
  btn.style.background = '';
  btn.disabled = false;
}

// ===== TOAST =====
function showToast(title, msg) {
  const toast = document.getElementById('toast');
  const titleEl = document.getElementById('toastTitle');
  const msgEl = document.getElementById('toastMsg');
  if (!toast) return false;

  titleEl.textContent = title;
  msgEl.textContent = msg;
  toast.classList.add('show');

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 4000);

  return false;
}

// ===== SCROLL TO SECTION =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== SMOOTH ANCHOR LINKS =====
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===== PARALLAX HERO =====
function initParallax() {
  const heroImg = document.querySelector('.hero-img');
  if (!heroImg) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImg.style.transform = `scale(1.08) translateY(${scrollY * 0.2}px)`;
    }
  });
}

// ===== HERO SCROLL HINT =====
function initHeroScrollHint() {
  const hint = document.querySelector('.hero-scroll-hint');
  if (!hint) return;
  window.addEventListener('scroll', () => {
    hint.style.opacity = window.scrollY > 80 ? '0' : '1';
  });
}

// ===== MAIN INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderServicios();
  renderStaff();
  renderSedes();
  renderPlanes();
  renderNoticias();

  initNavbar();
  initHamburger();
  initActiveNav();
  initFilters();
  initSmoothLinks();
  initParticles();
  initParallax();
  initHeroScrollHint();

  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    if (input.closest('#citaForm') || input.closest('#reclamoForm')) input.max = "2028-12-31";
  });
});