// ==========================================
// 1. DEFINICIÓN DE NUTRIENTES (4 NIVELES)
// ==========================================
const NUTRIENTES_META = [
  { id: 'agua', nombre: 'Agua', unidad: 'ml', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 5000, desc: 'Transporta nutrientes, regula la temperatura y mantiene el rendimiento físico y mental.' },
  { id: 'kcal', nombre: 'Calorías', unidad: 'kcal', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 3800, desc: 'Energía total del día. Si entrenás o crecés, necesitás cubrirlas sin pasarte en exceso.' },
  { id: 'prot', nombre: 'Proteínas', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 200, desc: 'Ladrillos para reparar y hacer crecer músculos, tendones, piel y enzimas.' },
  { id: 'carb', nombre: 'Carbohidratos', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 500, desc: 'Combustible principal del cerebro y de los entrenamientos intensos (glucógeno).' },
  { id: 'grasas', nombre: 'Grasas totales', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 130, desc: 'Clave para producir hormonas (como testosterona) y absorber vitaminas A, D, E y K.' },
  { id: 'fibra', nombre: 'Fibra', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 65, desc: 'Alimenta la microbiota intestinal, da saciedad y regula el azúcar en sangre.' },

  { id: 'potasio', nombre: 'Potasio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 6000, desc: 'Evita calambres, regula la contracción muscular y equilibra el sodio.' },
  { id: 'magnesio', nombre: 'Magnesio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 800, desc: 'Participa en +300 reacciones: relajación muscular, sueño profundo y energía celular.' },
  { id: 'hierro', nombre: 'Hierro', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 45, desc: 'Lleva oxígeno en la sangre a los músculos y el cerebro. Su falta da cansancio.' },
  { id: 'calcio', nombre: 'Calcio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 2500, desc: 'Fundamental a los 16 años para alcanzar el pico máximo de densidad ósea.' },
  { id: 'zinc', nombre: 'Zinc', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 35, desc: 'Refuerza el sistema inmune, la cicatrización y la síntesis de proteínas.' },
  { id: 'sodio', nombre: 'Sodio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 2300, esLimite: true, desc: 'Necesario para hidratación y nervios, pero en exceso retiene líquidos y sube la presión.' },

  { id: 'vitD', nombre: 'Vitamina D', unidad: 'UI', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: 4000, desc: 'Actúa como hormona: fija el calcio en huesos, mejora fuerza y estado de ánimo.' },
  { id: 'vitC', nombre: 'Vitamina C', unidad: 'mg', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: 2000, desc: 'Antioxidante, forma colágeno y triplica la absorción del hierro vegetal.' },
  { id: 'vitB12', nombre: 'Vitamina B12', unidad: 'mcg', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: null, desc: 'Esencial para glóbulos rojos y sistema nervioso. El exceso se elimina sin problema.' },
  { id: 'vitA', nombre: 'Vitamina A', unidad: 'mcg', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: 2800, desc: 'Clave para la vista nocturna, piel sana y defensas.' },
  { id: 'complejoB', nombre: 'Complejo B (B1/B6/B9)', unidad: '%IDR', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: null, desc: 'Convierte la comida en energía utilizable (ATP). Hidrosoluble: no se acumula.' },

  { id: 'vitE', nombre: 'Vitamina E', unidad: 'mg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 800, desc: 'Protege las membranas celulares del daño oxidativo tras entrenar.' },
  { id: 'vitK', nombre: 'Vitamina K', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: null, desc: 'Coagulación normal y guía el calcio hacia los huesos en lugar de las arterias.' },
  { id: 'omega3', nombre: 'Omega-3', unidad: 'mg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 5000, desc: 'Antiinflamatorio natural, mejora la concentración, memoria y salud cardiovascular.' },
  { id: 'selenio', nombre: 'Selenio', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 400, desc: 'Regula la glándula tiroides y el metabolismo.' },
  { id: 'yodo', nombre: 'Yodo', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 900, desc: 'Indispensable para hormonas tiroideas y energía diaria.' }
];

// ==========================================
// 2. MENÚ AMPLIO DE ALIMENTOS (24 ITEMS)
// ==========================================
const ALIMENTOS_DEFAULT = [
  // Básicos diarios (populares iniciales)
  { id: 'agua', cat: 'grasas_snacks', popular: 10, nombre: '💧 Agua (1 vaso)', porcion: '250 ml', valores: { agua: 250 } },
  { id: 'sol', cat: 'grasas_snacks', popular: 9, nombre: '☀️ Sol 15 min', porcion: 'Exposición directa', valores: { vitD: 600 } },
  { id: 'pollo', cat: 'proteina', popular: 8, nombre: '🍗 Pechuga de pollo', porcion: '150 g cocida', valores: { agua: 98, kcal: 248, prot: 46.5, carb: 0, grasas: 5.4, fibra: 0, potasio: 384, magnesio: 43, hierro: 1.5, calcio: 22, zinc: 1.5, sodio: 111, vitD: 5, vitB12: 0.5, vitA: 9, complejoB: 45, vitE: 0.4, vitK: 0.5, omega3: 90, selenio: 41, yodo: 10 } },
  { id: 'carne', cat: 'proteina', popular: 8, nombre: '🥩 Carne vacuna', porcion: '150 g magra', valores: { agua: 95, kcal: 280, prot: 42, carb: 0, grasas: 11, fibra: 0, potasio: 480, magnesio: 34, hierro: 3.8, calcio: 18, zinc: 7.2, sodio: 95, vitD: 7, vitB12: 3.6, vitA: 5, complejoB: 38, vitE: 0.6, vitK: 1.8, omega3: 60, selenio: 33, yodo: 12 } },
  { id: 'huevo', cat: 'proteina', popular: 8, nombre: '🥚 Huevo entero', porcion: '1 unidad (60g)', valores: { agua: 45, kcal: 78, prot: 6.3, carb: 0.6, grasas: 5.3, fibra: 0, potasio: 69, magnesio: 6, hierro: 0.9, calcio: 28, zinc: 0.6, sodio: 71, vitD: 44, vitB12: 0.6, vitA: 80, complejoB: 14, vitE: 0.5, vitK: 0.2, omega3: 40, selenio: 15.4, yodo: 24 } },
  { id: 'banana', cat: 'frutas_verduras', popular: 7, nombre: '🍌 Banana', porcion: '1 mediana (120g)', valores: { agua: 90, kcal: 105, prot: 1.3, carb: 27, grasas: 0.4, fibra: 3.1, potasio: 422, magnesio: 32, hierro: 0.3, calcio: 6, zinc: 0.2, sodio: 1, vitC: 10.3, vitA: 4, complejoB: 22, vitE: 0.1, vitK: 0.6, omega3: 32, selenio: 1.2 } },
  { id: 'leche', cat: 'proteina', popular: 7, nombre: '🥛 Leche (1 taza)', porcion: '250 ml', valores: { agua: 220, kcal: 150, prot: 8, carb: 12, grasas: 8, fibra: 0, potasio: 360, magnesio: 27, hierro: 0.1, calcio: 300, zinc: 1, sodio: 105, vitD: 100, vitB12: 1.2, vitA: 115, complejoB: 18, vitE: 0.2, vitK: 0.8, omega3: 75, selenio: 9, yodo: 55 } },
  { id: 'pan', cat: 'carbos', popular: 6, nombre: '🍞 Pan (2 rebanadas)', porcion: '60 g', valores: { agua: 22, kcal: 160, prot: 5.4, carb: 30, grasas: 2, fibra: 2.2, potasio: 75, magnesio: 18, hierro: 2.1, calcio: 75, zinc: 0.6, sodio: 290, complejoB: 18, vitE: 0.2, selenio: 14, yodo: 15 } },
  { id: 'fideos', cat: 'carbos', popular: 6, nombre: '🍝 Plato de fideos', porcion: '200 g cocidos', valores: { agua: 125, kcal: 280, prot: 10, carb: 56, grasas: 1.8, fibra: 3.2, potasio: 88, magnesio: 36, hierro: 2.4, calcio: 14, zinc: 1.1, sodio: 12, complejoB: 25, vitE: 0.2, selenio: 45 } },
  { id: 'masitas', cat: 'grasas_snacks', popular: 5, nombre: '🍪 Masitas / Galletitas', porcion: '4 unidades (40g)', valores: { agua: 2, kcal: 185, prot: 2.4, carb: 27, grasas: 7.5, fibra: 0.8, potasio: 45, magnesio: 9, hierro: 1.1, calcio: 15, zinc: 0.3, sodio: 165, complejoB: 8, vitE: 0.5, selenio: 4 } },

  // Nuevos alimentos estratégicos (bajos en calorías / ricos en fibra, omega-3 y minerales)
  { id: 'ravioles_verdura', cat: 'carbos', popular: 3, nombre: '🥟 Ravioles de verdura', porcion: '1 plato (220g)', valores: { agua: 130, kcal: 310, prot: 13, carb: 48, grasas: 7, fibra: 4.5, potasio: 240, magnesio: 45, hierro: 2.8, calcio: 95, zinc: 1.4, sodio: 420, vitA: 180, vitK: 85, complejoB: 28, selenio: 35 } },
  { id: 'atun', cat: 'proteina', popular: 3, nombre: '🐟 Atún al natural', porcion: '1 lata esc. (120g)', valores: { agua: 88, kcal: 130, prot: 28, carb: 0, grasas: 1.2, fibra: 0, potasio: 280, magnesio: 34, hierro: 1.6, calcio: 14, zinc: 0.9, sodio: 320, vitD: 150, vitB12: 2.8, vitA: 20, complejoB: 40, omega3: 320, selenio: 85, yodo: 35 } },
  { id: 'manzana', cat: 'frutas_verduras', popular: 3, nombre: '🍎 Manzana', porcion: '1 mediana (180g)', valores: { agua: 154, kcal: 95, prot: 0.5, carb: 25, grasas: 0.3, fibra: 4.4, potasio: 195, magnesio: 9, hierro: 0.2, calcio: 11, zinc: 0.1, sodio: 2, vitC: 8.4, vitA: 5, vitE: 0.3, vitK: 4 } },
  { id: 'naranja', cat: 'frutas_verduras', popular: 2, nombre: '🍊 Naranja', porcion: '1 mediana (150g)', valores: { agua: 130, kcal: 70, prot: 1.3, carb: 17.5, grasas: 0.2, fibra: 3.6, potasio: 270, magnesio: 15, hierro: 0.2, calcio: 60, zinc: 0.1, sodio: 0, vitC: 80, vitA: 17, complejoB: 15 } },
  { id: 'tomate', cat: 'frutas_verduras', popular: 3, nombre: '🍅 Tomate', porcion: '1 mediano (120g)', valores: { agua: 113, kcal: 22, prot: 1.1, carb: 4.8, grasas: 0.2, fibra: 1.5, potasio: 290, magnesio: 13, hierro: 0.3, calcio: 12, zinc: 0.2, sodio: 6, vitC: 17, vitA: 50, vitE: 0.7, vitK: 9.5 } },
  { id: 'espinaca', cat: 'frutas_verduras', popular: 2, nombre: '🥬 Espinaca / Acelga', porcion: '1 taza cocida (150g)', valores: { agua: 136, kcal: 35, prot: 4.2, carb: 5.5, grasas: 0.4, fibra: 4.1, potasio: 680, magnesio: 125, hierro: 4.5, calcio: 190, zinc: 1.1, sodio: 110, vitC: 15, vitA: 650, vitE: 2.8, vitK: 540, complejoB: 45 } },
  { id: 'lentejas', cat: 'carbos', popular: 2, nombre: '🍲 Lentejas cocidas', porcion: '1 taza (180g)', valores: { agua: 125, kcal: 210, prot: 16.5, carb: 36, grasas: 0.7, fibra: 14, potasio: 660, magnesio: 65, hierro: 6, calcio: 35, zinc: 2.3, sodio: 4, complejoB: 55, selenio: 5 } },
  { id: 'avena', cat: 'carbos', popular: 2, nombre: '🥣 Avena tradicional', porcion: '1/2 taza seca (45g)', valores: { agua: 4, kcal: 170, prot: 6, carb: 30, grasas: 3.1, fibra: 4.6, potasio: 165, magnesio: 62, hierro: 2.1, calcio: 24, zinc: 1.8, sodio: 2, complejoB: 22, selenio: 14 } },
  { id: 'nueces', cat: 'grasas_snacks', popular: 3, nombre: '🧠 Nueces', porcion: '1 puñado (25g)', valores: { agua: 1, kcal: 163, prot: 3.8, carb: 3.4, grasas: 16.3, fibra: 1.7, potasio: 110, magnesio: 40, hierro: 0.7, calcio: 25, zinc: 0.8, sodio: 1, vitE: 0.2, complejoB: 12, omega3: 2250, selenio: 1.2 } },
  { id: 'almendras', cat: 'grasas_snacks', popular: 3, nombre: '🌰 Almendras', porcion: '1 puñado (25g)', valores: { agua: 1, kcal: 145, prot: 5.3, carb: 5.4, grasas: 12.5, fibra: 3.1, potasio: 183, magnesio: 68, hierro: 0.9, calcio: 67, zinc: 0.8, sodio: 0, vitE: 6.4, complejoB: 15 } },
  { id: 'arroz', cat: 'carbos', popular: 3, nombre: '🍚 Plato de arroz', porcion: '200 g cocido', valores: { agua: 136, kcal: 260, prot: 5.4, carb: 56, grasas: 0.6, fibra: 0.8, potasio: 70, magnesio: 24, hierro: 0.4, calcio: 20, zinc: 1, sodio: 2, complejoB: 12, selenio: 15 } },
  { id: 'papa', cat: 'carbos', popular: 2, nombre: '🥔 Papa hervida/horno', porcion: '1 mediana (180g)', valores: { agua: 140, kcal: 155, prot: 3.4, carb: 35, grasas: 0.2, fibra: 3.2, potasio: 680, magnesio: 40, hierro: 0.6, calcio: 10, zinc: 0.5, sodio: 10, vitC: 18, complejoB: 25 } },
  { id: 'yogur', cat: 'proteina', popular: 2, nombre: '🍶 Yogur bebible/pote', porcion: '200 g', valores: { agua: 170, kcal: 130, prot: 7.5, carb: 18, grasas: 3, fibra: 0, potasio: 310, magnesio: 24, hierro: 0.1, calcio: 250, zinc: 1.2, sodio: 95, vitD: 80, vitB12: 0.9, vitA: 55, complejoB: 16, yodo: 60 } },
  { id: 'queso', cat: 'proteina', popular: 2, nombre: '🧀 Queso cremoso/fresco', porcion: '50 g', valores: { agua: 25, kcal: 145, prot: 10.5, carb: 1, grasas: 11, fibra: 0, potasio: 45, magnesio: 12, hierro: 0.2, calcio: 310, zinc: 1.4, sodio: 280, vitD: 12, vitB12: 0.6, vitA: 125, yodo: 18 } }
];

// ==========================================
// 3. CÁLCULO DE METAS DINÁMICAS
// ==========================================
function calcularMetasPorPerfil(peso, edad, factorActividad, ajusteKcal = 0) {
  const agua = Math.round(peso * 35);
  const tmb = (10 * peso) + (6.25 * 170) - (5 * edad) + 5;
  const kcal = Math.round(tmb * factorActividad) + ajusteKcal;
  const prot = Math.round(peso * 1.8);
  const grasas = Math.round((kcal * 0.28) / 9);
  const carb = Math.round((kcal - (prot * 4) - (grasas * 9)) / 4);
  const fibra = Math.round((kcal / 1000) * 14);

  return {
    agua, kcal, prot, carb, grasas, fibra,
    potasio: edad < 19 ? 3000 : 3400,
    magnesio: edad < 19 ? 410 : 400,
    hierro: edad < 19 ? 11 : 8,
    calcio: edad < 19 ? 1300 : 1000,
    zinc: 11,
    sodio: 2300,
    vitD: 600,
    vitC: edad < 19 ? 75 : 90,
    vitB12: 2.4,
    vitA: 900,
    complejoB: 100,
    vitE: 15,
    vitK: edad < 19 ? 75 : 120,
    omega3: 1600,
    selenio: 55,
    yodo: 150
  };
}

// ==========================================
// 4. ESTADO Y ALMACENAMIENTO LOCAL
// ==========================================
const STORAGE_KEY = 'nutriapp_data_v2';

function obtenerFechaLocal() {
  const hoy = new Date();
  return hoy.getFullYear() + '-' +
    String(hoy.getMonth() + 1).padStart(2, '0') + '-' +
    String(hoy.getDate()).padStart(2, '0');
}

function cargarEstado() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  const hoy = obtenerFechaLocal();
  if (guardado) {
    const data = JSON.parse(guardado);
    if (data.fechaActual !== hoy) {
      if (data.registrosHoy && data.registrosHoy.length > 0) {
        data.historial7d = data.historial7d || {};
        data.historial7d[data.fechaActual] = sumarNutrientes(data.registrosHoy);
        const fechas = Object.keys(data.historial7d).sort().slice(-7);
        const nuevoHist = {};
        fechas.forEach(f => nuevoHist[f] = data.historial7d[f]);
        data.historial7d = nuevoHist;
      }
      data.fechaActual = hoy;
      data.registrosHoy = [];
      guardarEstado(data);
    }
    return data;
  }

  const perfilInicial = { peso: 60, edad: 16, actividad: 1.55, objetivo: 0 };
  return {
    fechaActual: hoy,
    perfil: perfilInicial,
    metas: calcularMetasPorPerfil(perfilInicial.peso, perfilInicial.edad, perfilInicial.actividad, 0),
    alimentos: ALIMENTOS_DEFAULT,
    registrosHoy: [],
    historial7d: {}
  };
}

function guardarEstado(nuevoEstado = state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevoEstado));
}

let state = cargarEstado();
let multiplicadorActual = 1;
let modoEdicionBotones = false;
let categoriaMenuActual = 'todos';
let filtroMenuTexto = '';
// ==========================================
// 5. CÁLCULO Y SUGERIDOR INTELIGENTE
// ==========================================
function sumarNutrientes(registros) {
  const totales = {};
  NUTRIENTES_META.forEach(n => totales[n.id] = 0);
  registros.forEach(reg => {
    Object.entries(reg.valores).forEach(([k, v]) => {
      if (totales[k] !== undefined) totales[k] += v * reg.mult;
    });
  });
  return totales;
}

function generarSugerencia(totales) {
  const prioridades = ['agua', 'prot', 'fibra', 'potasio', 'magnesio', 'hierro', 'calcio', 'vitD', 'omega3'];
  let mayorDeficit = null;
  let mayorRatio = 0;

  prioridades.forEach(id => {
    const meta = state.metas[id] || 0;
    const actual = totales[id] || 0;
    if (meta > 0 && actual < meta) {
      const ratioFaltante = (meta - actual) / meta;
      if (ratioFaltante > mayorRatio) {
        mayorRatio = ratioFaltante;
        mayorDeficit = { id, faltante: meta - actual };
      }
    }
  });

  if (!mayorDeficit) {
    return '🎉 ¡Excelente! Ya cubriste tus prioridades nutricionales principales de hoy.';
  }

  const infoNut = NUTRIENTES_META.find(n => n.id === mayorDeficit.id);
  const kcalRestantes = Math.max(50, state.metas.kcal - (totales.kcal || 0));

  let mejorAlimento = null;
  let mejorScore = 0;

  state.alimentos.forEach(al => {
    const aporte = al.valores[mayorDeficit.id] || 0;
    const kcalAl = al.valores.kcal || 1;
    if (aporte > 0 && (al.valores.kcal || 0) <= kcalRestantes + 80) {
      const score = aporte / Math.max(20, kcalAl);
      if (score > mejorScore) {
        mejorScore = score;
        mejorAlimento = al;
      }
    }
  });

  const faltanteRedondeado = Math.round(mayorDeficit.faltante * 10) / 10;
  if (mejorAlimento) {
    const aporte = mejorAlimento.valores[mayorDeficit.id];
    const porciones = Math.max(1, Math.round((mayorDeficit.faltante / aporte) * 10) / 10);
    return `💡 Te faltan <strong>${faltanteRedondeado} ${infoNut.unidad} de ${infoNut.nombre}</strong> ≈ <strong>${porciones}x ${mejorAlimento.nombre}</strong> (sin pasarte de calorías).`;
  }

  return `💡 Hoy te faltan <strong>${faltanteRedondeado} ${infoNut.unidad} de ${infoNut.nombre}</strong>.`;
}

// ==========================================
// 6. RENDERIZADO DE INTERFAZ (HOME Y MENÚ)
// ==========================================
function mostrarToast(msg) {
  const prev = document.querySelector('.toast');
  if (prev) prev.remove();
  const div = document.createElement('div');
  div.className = 'toast';
  div.textContent = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 1800);
}

function crearTarjetaAlimento(al, indexEnState, permitirEliminar) {
  const btn = document.createElement('div');
  btn.className = 'btn-alimento';
  const kcal = al.valores.kcal ? `${Math.round(al.valores.kcal * multiplicadorActual)} kcal` : '';
  const agua = al.valores.agua && !al.valores.kcal ? `${al.valores.agua * multiplicadorActual} ml` : '';
  const vitD = al.valores.vitD && !al.valores.kcal ? `${al.valores.vitD * multiplicadorActual} UI Vit D` : '';
  const sub = [kcal, agua, vitD, al.porcion].filter(Boolean).join(' • ');

  const botonDerecha = permitirEliminar
    ? '<button class="btn-eliminar-item" title="Eliminar">✖</button>'
    : '<button class="btn-info-item" title="Ver nutrientes">ℹ️</button>';

  btn.innerHTML = `
    <span class="titulo-item" style="padding-right:26px;">${al.nombre} ${multiplicadorActual > 1 ? `(x${multiplicadorActual})` : ''}</span>
    <span class="detalle-item">${sub}</span>
    ${botonDerecha}
  `;

  btn.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-eliminar-item')) {
      state.alimentos.splice(indexEnState, 1);
      guardarEstado();
      renderTodo();
      return;
    }
    if (e.target.classList.contains('btn-info-item')) {
      abrirFichaAlimento(al);
      return;
    }
    registrarAlimento(al);
  });
  return btn;
}
function renderTodo() {
  const totales = sumarNutrientes(state.registrosHoy);

  document.getElementById('fecha-hoy').textContent = `Hoy (${state.fechaActual}) • ${state.perfil.peso} kg`;
  document.getElementById('res-agua').textContent = `${Math.round(totales.agua)} / ${state.metas.agua} ml`;
  document.getElementById('res-kcal').textContent = `${Math.round(totales.kcal)} / ${state.metas.kcal}`;
  document.getElementById('res-prot').textContent = `${Math.round(totales.prot)} / ${state.metas.prot} g`;
  document.getElementById('res-vitd').textContent = `${Math.round(totales.vitD)} / ${state.metas.vitD} UI`;

  document.getElementById('btn-deshacer').disabled = state.registrosHoy.length === 0;
  document.getElementById('sugeridor-box').innerHTML = generarSugerencia(totales);

  // 1. Grilla HOME (Top 10 más populares / recientes)
  const gridHome = document.getElementById('grid-home');
  gridHome.innerHTML = '';
  const topHome = [...state.alimentos]
    .sort((a, b) => (b.popular || 0) - (a.popular || 0))
    .slice(0, 10);

  topHome.forEach(al => {
    const idxReal = state.alimentos.indexOf(al);
    gridHome.appendChild(crearTarjetaAlimento(al, idxReal, false));
  });

  // 2. Grilla MENÚ (Todos con búsqueda y filtro)
  const gridMenu = document.getElementById('grid-menu');
  gridMenu.innerHTML = '';
  const qMenu = filtroMenuTexto.toLowerCase().trim();

  state.alimentos.forEach((al, idxReal) => {
    const coincideCat = categoriaMenuActual === 'todos' || al.cat === categoriaMenuActual;
    const coincideTexto = !qMenu || al.nombre.toLowerCase().includes(qMenu) || al.porcion.toLowerCase().includes(qMenu);
    if (coincideCat && coincideTexto) {
      gridMenu.appendChild(crearTarjetaAlimento(al, idxReal, modoEdicionBotones));
    }
  });

  // Lista consumido hoy
  const listaHoy = document.getElementById('lista-hoy');
  listaHoy.innerHTML = '';
  if (state.registrosHoy.length === 0) {
    listaHoy.innerHTML = '<li style="color:var(--muted)">Aún no registraste nada hoy.</li>';
  } else {
    [...state.registrosHoy].reverse().forEach(reg => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${reg.nombre} <strong>x${reg.mult}</strong></span><span style="color:var(--muted)">${reg.hora}</span>`;
      listaHoy.appendChild(li);
    });
  }

  // 3. Pestaña NUTRIENTES (4 niveles con rangos de color)
  const contNut = document.getElementById('contenedor-nutrientes');
  contNut.innerHTML = '';
  let nivelActual = '';

  NUTRIENTES_META.forEach(n => {
    if (n.nivel !== nivelActual) {
      nivelActual = n.nivel;
      const h = document.createElement('div');
      h.className = 'nivel-titulo';
      h.textContent = nivelActual;
      contNut.appendChild(h);
    }

    const actual = Math.round((totales[n.id] || 0) * 10) / 10;
    const meta = state.metas[n.id] || 1;
    const maxSeg = n.maxSeguro;
    const diff = Math.round((meta - actual) * 10) / 10;

    const techoVisual = maxSeg ? Math.max(meta * 1.2, maxSeg) : meta;
    const pct = Math.min(100, Math.round((actual / techoVisual) * 100));

    let estadoTexto = `Faltan ${diff} ${n.unidad}`;
    let claseEstado = '';
    let claseBarra = '';

    if (maxSeg && actual > maxSeg) {
      estadoTexto = `🔴 Exceso: superaste el límite seguro (${maxSeg} ${n.unidad})`;
      claseEstado = 'exceso';
      claseBarra = 'danger';
    } else if (maxSeg && actual > meta && actual >= maxSeg * 0.85) {
      estadoTexto = `🟡 Zona alta (máx. seguro: ${maxSeg} ${n.unidad})`;
      claseBarra = 'warn';
    } else if (diff <= 0) {
      estadoTexto = maxSeg
        ? `🟢 Rango óptimo (máx. seguro: ${maxSeg} ${n.unidad})`
        : `🟢 Meta alcanzada (sin límite de exceso)`;
      claseEstado = 'ok';
    }

    const row = document.createElement('div');
    row.className = 'nutriente-row';
    row.innerHTML = `
      <div class="nutriente-top">
        <strong>${n.nombre} ℹ️</strong>
        <span>${actual} / ${meta} ${n.unidad}</span>
      </div>
      <div class="progress-bg">
        <div class="progress-fill ${claseBarra}" style="width: ${pct}%"></div>
      </div>
      <div class="rango-labels">
        <span>0</span>
        <span>Meta: ${meta}</span>
        <span>${maxSeg ? 'Máx: ' + maxSeg : 'Sin tope'}</span>
      </div>
      <div class="nutriente-faltante ${claseEstado}" style="margin-top:4px">${estadoTexto}</div>
    `;
    row.addEventListener('click', () => abrirDetalleNutriente(n, actual, meta));
    contNut.appendChild(row);
  });

  // 4. Perfil y Metas manuales
  document.getElementById('inp-peso').value = state.perfil.peso;
  document.getElementById('inp-edad').value = state.perfil.edad;
  document.getElementById('inp-actividad').value = String(state.perfil.actividad);
  document.getElementById('inp-objetivo').value = String(state.perfil.objetivo || 0);

  const formMetas = document.getElementById('form-metas-manuales');
  formMetas.innerHTML = '';
  NUTRIENTES_META.forEach(n => {
    const lbl = document.createElement('label');
    lbl.innerHTML = `${n.nombre} (${n.unidad}) <input type="number" step="any" data-meta-id="${n.id}" value="${state.metas[n.id]}" />`;
    formMetas.appendChild(lbl);
  });
}

// ==========================================
// 7. ACCIONES DE USUARIO Y EVENTOS
// ==========================================
function registrarAlimento(alimento) {
  const ahora = new Date();
  const hora = String(ahora.getHours()).padStart(2, '0') + ':' + String(ahora.getMinutes()).padStart(2, '0');
  state.registrosHoy.push({
    nombre: alimento.nombre,
    mult: multiplicadorActual,
    valores: alimento.valores,
    hora
  });
  // Sube popularidad para mantenerse en Home
  alimento.popular = (alimento.popular || 0) + 1;
  guardarEstado();
  renderTodo();
  mostrarToast(`+ ${alimento.nombre} (x${multiplicadorActual})`);
}

// Navegación por pestañas
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Multiplicador x1 / x2 / x3
document.querySelectorAll('.mult-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mult-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    multiplicadorActual = Number(btn.dataset.mult);
    renderTodo();
  });
});

// Buscador y categorías del Menú
document.getElementById('buscador-menu').addEventListener('input', (e) => {
  filtroMenuTexto = e.target.value;
  renderTodo();
});

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    categoriaMenuActual = btn.dataset.cat;
    renderTodo();
  });
});

// Deshacer
document.getElementById('btn-deshacer').addEventListener('click', () => {
  if (state.registrosHoy.length > 0) {
    const eliminado = state.registrosHoy.pop();
    guardarEstado();
    renderTodo();
    mostrarToast(`↩️ Deshecho: ${eliminado.nombre}`);
  }
});

// Modo editar botones en Menú
document.getElementById('btn-toggle-editar-botones').addEventListener('click', (e) => {
  modoEdicionBotones = !modoEdicionBotones;
  e.target.textContent = modoEdicionBotones ? '✅ Listo' : '✏️ Editar';
  renderTodo();
});

// Recalcular metas según perfil y objetivo
document.getElementById('btn-recalcular').addEventListener('click', () => {
  const peso = parseFloat(document.getElementById('inp-peso').value) || 60;
  const edad = parseInt(document.getElementById('inp-edad').value, 10) || 16;
  const actividad = parseFloat(document.getElementById('inp-actividad').value) || 1.55;
  const objetivo = parseInt(document.getElementById('inp-objetivo').value, 10) || 0;

  state.perfil = { peso, edad, actividad, objetivo };
  state.metas = calcularMetasPorPerfil(peso, edad, actividad, objetivo);
  guardarEstado();
  renderTodo();
  mostrarToast('🔄 Metas recalculadas');
});

// Guardar metas manuales
document.getElementById('btn-guardar-metas').addEventListener('click', () => {
  document.querySelectorAll('#form-metas-manuales input').forEach(inp => {
    const id = inp.dataset.metaId;
    const val = parseFloat(inp.value);
    if (!isNaN(val) && val >= 0) state.metas[id] = val;
  });
  guardarEstado();
  renderTodo();
  mostrarToast('💾 Metas guardadas');
});

// ==========================================
// 8. MODAL FICHA DE ALIMENTO (AL TOCAR ℹ️)
// ==========================================
const modalAlimento = document.getElementById('modal-alimento');
let alimentoFichaActual = null;

document.getElementById('btn-cerrar-alimento').addEventListener('click', () => modalAlimento.classList.add('hidden'));
document.getElementById('btn-ficha-agregar').addEventListener('click', () => {
  if (alimentoFichaActual) {
    registrarAlimento(alimentoFichaActual);
    modalAlimento.classList.add('hidden');
  }
});

function abrirFichaAlimento(al) {
  alimentoFichaActual = al;
  document.getElementById('ficha-al-titulo').textContent = al.nombre;
  document.getElementById('ficha-al-porcion').textContent = `Porción base: ${al.porcion}`;

  const lista = document.getElementById('ficha-al-lista');
  lista.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'ficha-grid';

  NUTRIENTES_META.forEach(n => {
    const val = al.valores[n.id] || 0;
    if (val > 0) {
      const item = document.createElement('div');
      item.className = 'ficha-item';
      item.innerHTML = `<span>${n.nombre}</span><strong>${val} ${n.unidad}</strong>`;
      grid.appendChild(item);
    }
  });
  lista.appendChild(grid);
  modalAlimento.classList.remove('hidden');
}

// ==========================================
// 9. MODAL DETALLE DE NUTRIENTE
// ==========================================
const modalNut = document.getElementById('modal-nutriente');
document.getElementById('btn-cerrar-nutriente').addEventListener('click', () => modalNut.classList.add('hidden'));

function abrirDetalleNutriente(n, actual, meta) {
  document.getElementById('detalle-nut-titulo').textContent = `${n.nombre} (${actual} / ${meta} ${n.unidad})`;
  document.getElementById('detalle-nut-desc').textContent = n.desc;
  document.getElementById('detalle-nut-rango').innerHTML = n.maxSeguro
    ? `🟢 <strong>Meta diaria:</strong> ${meta} ${n.unidad} &nbsp;|&nbsp; 🔴 <strong>Tope seguro:</strong> ${n.maxSeguro} ${n.unidad}`
    : `🟢 <strong>Meta diaria:</strong> ${meta} ${n.unidad} &nbsp;|&nbsp; ✅ <strong>Sin tope tóxico</strong> por alimentos`;

  const fuentes = state.alimentos
    .filter(al => (al.valores[n.id] || 0) > 0)
    .sort((a, b) => (b.valores[n.id] || 0) - (a.valores[n.id] || 0));

  const contFuentes = document.getElementById('detalle-nut-alimentos');
  if (fuentes.length === 0) {
    contFuentes.innerHTML = '<p class="texto-suave">Ningún alimento del menú aporta este nutriente.</p>';
  } else {
    contFuentes.innerHTML = '';
    fuentes.forEach(al => {
      const cant = al.valores[n.id];
      const div = document.createElement('div');
      div.className = 'alimento-fuente-item';
      div.innerHTML = `
        <div><strong>${al.nombre}</strong><br><span class="texto-suave">${al.porcion} → <b>+${cant} ${n.unidad}</b></span></div>
        <button class="btn-primary" style="padding:5px 10px;">+1</button>
      `;
      div.querySelector('button').addEventListener('click', () => {
        registrarAlimento(al);
        modalNut.classList.add('hidden');
      });
      contFuentes.appendChild(div);
    });
  }
  modalNut.classList.remove('hidden');
}
// ==========================================
// 10. MODAL IA / JSON, HISTORIAL Y RESPALDOS
// ==========================================
const modalIA = document.getElementById('modal-ia');
document.getElementById('btn-abrir-ia').addEventListener('click', () => modalIA.classList.remove('hidden'));
document.getElementById('btn-cerrar-modal').addEventListener('click', () => modalIA.classList.add('hidden'));

document.getElementById('btn-copiar-prompt').addEventListener('click', () => {
  const promptIA = `Actuá como nutricionista. Devolveme ÚNICAMENTE un JSON válido (sin texto extra ni markdown) con los valores nutricionales aproximados para esta comida: [ESCRIBÍ ACÁ TU COMIDA Y CANTIDAD]. Usá exactamente esta estructura, elegí una categoría válida ("proteina", "carbos", "frutas_verduras" o "grasas_snacks") y poné 0 si no aplica: {"nombre":"🍽️ Nombre corto","cat":"carbos","porcion":"ej. 1 plato (250g)","valores":{"agua":0,"kcal":0,"prot":0,"carb":0,"grasas":0,"fibra":0,"potasio":0,"magnesio":0,"hierro":0,"calcio":0,"zinc":0,"sodio":0,"vitD":0,"vitC":0,"vitB12":0,"vitA":0,"complejoB":0,"vitE":0,"vitK":0,"omega3":0,"selenio":0,"yodo":0}}`;

  navigator.clipboard.writeText(promptIA).then(() => {
    mostrarToast('📋 Prompt copiado al portapapeles');
  });
});

document.getElementById('btn-procesar-json').addEventListener('click', () => {
  try {
    const raw = document.getElementById('txt-json-comida').value.trim();
    const limpio = raw.replace(/\x60\x60\x60json|\x60\x60\x60/g, '').trim();
    const obj = JSON.parse(limpio);
    if (!obj.nombre || !obj.valores) throw new Error('Formato inválido');
    state.alimentos.push({
      id: 'custom_' + Date.now(),
      cat: obj.cat || 'carbos',
      popular: 6,
      nombre: obj.nombre,
      porcion: obj.porcion || '1 porción',
      valores: obj.valores
    });
    guardarEstado();
    renderTodo();
    document.getElementById('txt-json-comida').value = '';
    modalIA.classList.add('hidden');
    mostrarToast(`✅ Agregado al Menú: ${obj.nombre}`);
  } catch (err) {
    alert('Error en el JSON. Asegurate de pegar solo el bloque JSON generado por la IA.');
  }
});

// Modal Historial 7 días
const modalHist = document.getElementById('modal-historial');
document.getElementById('btn-historial-7d').addEventListener('click', () => {
  const cont = document.getElementById('contenido-7d');
  const fechas = Object.keys(state.historial7d).sort().reverse();
  if (fechas.length === 0) {
    cont.innerHTML = '<p class="texto-suave">Todavía no hay días cerrados en el historial. Se guardan automáticamente cada medianoche.</p>';
  } else {
    cont.innerHTML = fechas.map(f => {
      const d = state.historial7d[f];
      return `
        <div class="nutriente-row">
          <strong>📅 ${f}</strong>
          <div class="texto-suave">💧 ${Math.round(d.agua || 0)} ml • 🔥 ${Math.round(d.kcal || 0)} kcal • 🥩 ${Math.round(d.prot || 0)} g • ☀️ ${Math.round(d.vitD || 0)} UI</div>
        </div>
      `;
    }).join('');
  }
  modalHist.classList.remove('hidden');
});
document.getElementById('btn-cerrar-historial').addEventListener('click', () => modalHist.classList.add('hidden'));

// Exportar / Importar Respaldo
document.getElementById('btn-exportar').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `NutriApp_respaldo_${obtenerFechaLocal()}.json`;
  a.click();
});

document.getElementById('btn-importar').addEventListener('click', () => {
  document.getElementById('file-importar').click();
});

document.getElementById('file-importar').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      if (!data.metas || !data.alimentos) throw new Error('Archivo inválido');
      state = data;
      guardarEstado();
      renderTodo();
      mostrarToast('✅ Respaldo restaurado');
    } catch {
      alert('El archivo JSON no es válido para NutriApp.');
    }
  };
  reader.readAsText(file);
});

// ==========================================
// 11. PESTAÑA APRENDER (10 CAPÍTULOS COMPLETOS)
// ==========================================
const CAPITULOS_APRENDER = [
  {
    titulo: '1. ☀️ ¿Qué son las UI del Sol y cuánta Vitamina D necesito?',
    tags: 'sol vitamina d ui rayos uvb tiempo',
    html: `<p><strong>UI</strong> significa <em>Unidades Internacionales</em> y mide la potencia biológica de vitaminas como la D.</p>
    <ul>
      <li><strong>Meta diaria (16 años):</strong> 600 UI.</li>
      <li><strong>15 minutos de sol directo</strong> (brazos y piernas, sin protector, cerca del mediodía) fabrican entre <strong>600 y 1.000 UI</strong>. ¡Con eso ya cubrís el día!</li>
      <li><strong>¿Y si tomo 2 horas de sol?</strong> Tu piel tiene un freno automático y deja de producir Vitamina D extra (no te intoxicás por el sol), aunque sí podés quemarte la piel. El tope de <strong>4.000 UI</strong> aplica sobre todo si tomás suplementos en gotas o pastillas.</li>
    </ul>`
  },
  {
    titulo: '2. 🥩 Radiografía de alimentos: ¿qué aporta cada uno?',
    tags: 'carne pollo huevo banana leche atun espinaca lentejas nueces',
    html: `<ul>
      <li><strong>🥩 Carne vacuna (150g):</strong> ~42g de proteína + <strong>Hierro hemo</strong> (3.8 mg), <strong>Zinc</strong> (7.2 mg, clave para defensas y hormonas) y <strong>Vitamina B12</strong> (3.6 mcg).</li>
      <li><strong>🍗 Pechuga de pollo (150g):</strong> ~46g de proteína magra, Selenio y Complejo B con muy pocas calorías.</li>
      <li><strong>🐟 Atún (1 lata):</strong> ~28g de proteína + <strong>Omega-3</strong>, Vitamina D y Selenio.</li>
      <li><strong>🥚 Huevo (1 unidad):</strong> ~6.3g de proteína completa, Vitamina A, D, B12, Yodo y colina para la memoria.</li>
      <li><strong>🥬 Espinaca / Acelga (1 taza):</strong> Apenas 35 kcal y aporta <strong>4.5 mg de Hierro</strong>, 680 mg de Potasio, Magnesio y Vitamina K.</li>
      <li><strong>🍲 Lentejas (1 taza):</strong> 14g de fibra, 16.5g de proteína y 6 mg de Hierro.</li>
      <li><strong>🧠 Nueces (25g):</strong> El mejor alimento vegetal para <strong>Omega-3</strong> (2.250 mg en un puñado).</li>
    </ul>`
  },
  {
    titulo: '3. 💪 Proteínas y Síntesis Muscular: cómo aprovecharlas',
    tags: 'proteina musculo entrenar gimnasio crecimiento',
    html: `<p>Entrenar en casa rompe fibras musculares; la proteína y el descanso las reconstruyen más fuertes.</p>
    <ul>
      <li><strong>Meta diaria:</strong> Entre <strong>1.6 y 2.0 g por kg de peso</strong> (para 60 kg son ~96 a 120 g/día).</li>
      <li><strong>Repartila en el día:</strong> Tu cuerpo aprovecha mejor 3 o 4 comidas con 20–35g de proteína cada una que comer todo junto a la noche.</li>
      <li><strong>No reemplaza a los carbohidratos:</strong> Si no comés suficientes carbos, el cuerpo usa proteína como energía en vez de usarla para músculo.</li>
    </ul>`
  },
  {
    titulo: '4. ⛽ Carbohidratos y Grasas: energía y hormonas',
    tags: 'carbohidratos grasas testosterona glucogeno energia',
    html: `<ul>
      <li><strong>Carbohidratos (fideos, arroz, papa, pan, frutas):</strong> Se guardan como <em>glucógeno</em> en músculos e hígado. Sin glucógeno te sentís sin fuerza a mitad del entrenamiento.</li>
      <li><strong>Grasas saludables (huevo, nueces, almendras, palta, aceite de oliva):</strong> A los 16 años son indispensables para fabricar hormonas de crecimiento y absorber las vitaminas A, D, E y K.</li>
    </ul>`
  },
  {
    titulo: '5. ⚡ Electrolitos: Potasio, Magnesio y Sodio',
    tags: 'potasio magnesio sodio calambres hidratacion',
    html: `<p>Tomar 2 litros de agua no alcanza si te faltan electrolitos para retenerla dentro de las células:</p>
    <ul>
      <li><strong>Potasio (banana, papa, espinaca, tomate):</strong> Mete agua dentro del músculo y evita calambres.</li>
      <li><strong>Magnesio (almendras, espinaca, avena, lentejas):</strong> Relaja el sistema nervioso, mejora el sueño y reduce la fatiga.</li>
      <li><strong>Sodio (sal, pan, quesos, fiambres):</strong> Necesario si transpirás mucho, pero en exceso retiene líquidos fuera de la célula.</li>
    </ul>`
  },
  {
    titulo: '6. 🩸 Hierro y Oxígeno: cómo evitar el cansancio',
    tags: 'hierro energia cansancio anemia vitamina c',
    html: `<p>El hierro fabrica la hemoglobina que lleva oxígeno desde los pulmones hasta tus músculos y cerebro.</p>
    <ul>
      <li><strong>Hierro Hemo (carne, pollo, atún):</strong> Se absorbe entre un 20% y 30% directamente.</li>
      <li><strong>Hierro No Hemo (lentejas, espinaca, avena):</strong> Se absorbe ~5%, pero si comés una <strong>naranja o tomate</strong> en la misma comida, la Vitamina C multiplica su absorción x3.</li>
    </ul>`
  },
  {
    titulo: '7. 🦴 Calcio + Vitamina D + K2: huesos de acero a los 16',
    tags: 'calcio huesos altura crecimiento vitamina k',
    html: '<p>Entre los 14 y los 20 años construís casi el <strong>90% de tu masa ósea de toda la vida</strong>.</p><ul><li>El <strong>Calcio</strong> (leche, yogur, queso, espinaca) es el material.</li><li>La <strong>Vitamina D</strong> (sol) abre la puerta para que el calcio pase del intestino a la sangre.</li><li>La <strong>Vitamina K</strong> (verduras verdes, huevo) dirige ese calcio directo hacia tus huesos.</li></ul>'
  },
  {
    titulo: '8. 🧠 Omega-3 y Micronutrientes para estudiar mejor',
    tags: 'omega 3 cerebro memoria estudio concentracion b12 zinc',
    html: '<p>Tu cerebro está hecho en un 60% de grasa y consume el 20% de tu energía diaria:</p><ul><li><strong>Omega-3 (nueces, atún, huevo):</strong> Forma parte de las membranas de las neuronas y mejora la velocidad de aprendizaje y memoria.</li><li><strong>Vitamina B12 y Hierro:</strong> Evitan la niebla mental y la falta de concentración al estudiar.</li><li><strong>Zinc y Yodo:</strong> Mantienen activa la tiroides y el enfoque mental.</li></ul>'
  },
  {
    titulo: '9. 🧪 Barras Verdes vs. Rojas: vitaminas que se eliminan o acumulan',
    tags: 'b12 vitamina c exceso limite verde amarillo rojo',
    html: '<p>¿Por qué algunas barras de NutriApp no se ponen rojas aunque te pases?</p><ul><li><strong>Hidrosolubles (Complejo B y Vitamina C):</strong> Se disuelven en agua. Si comés B12 de más en un asado, tu cuerpo usa lo que necesita y elimina el resto por orina sin riesgo.</li><li><strong>Liposolubles (A, D, E, K) y Minerales (Hierro, Sodio):</strong> Se almacenan en el hígado o tejidos, por eso tienen un tope máximo seguro (zona amarilla/roja).</li></ul>'
  },
  {
    titulo: '10. 💧 Hidratación inteligente y el mito de los 2 litros',
    tags: 'agua hidratacion sed entrenar color',
    html: '<p>La necesidad real de agua depende de tu peso (~35 ml por kg = ~2.100 ml para 60 kg) y de cuánto transpirás.</p><ul><li><strong>La comida también hidrata:</strong> Una manzana, un tomate o un plato de fideos suman entre 110 y 150 ml de agua (NutriApp ya lo cuenta).</li><li><strong>El mejor indicador:</strong> Si tu orina es amarillo claro casi transparente, estás bien hidratado. Si es oscura, sumá 1 o 2 vasos de agua.</li></ul>'
  }
];

function renderCapitulos(filtro = '') {
  const cont = document.getElementById('contenedor-capitulos');
  if (!cont) return;
  const q = filtro.toLowerCase().trim();
  const filtrados = CAPITULOS_APRENDER.filter(c =>
    !q || c.titulo.toLowerCase().includes(q) || c.tags.includes(q) || c.html.toLowerCase().includes(q)
  );

  cont.innerHTML = filtrados.map((c, idx) => `
    <details class="capitulo-card" ${idx === 0 && !q ? 'open' : ''}>
      <summary>${c.titulo} <span>▼</span></summary>
      <div class="capitulo-body">${c.html}</div>
    </details>
  `).join('');
}

const inpBuscadorAprender = document.getElementById('buscador-aprender');
if (inpBuscadorAprender) {
  inpBuscadorAprender.addEventListener('input', (e) => renderCapitulos(e.target.value));
}

// Registro de Service Worker PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Inicializar
renderCapitulos();
renderTodo();
