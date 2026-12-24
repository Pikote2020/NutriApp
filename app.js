// ==========================================
// 1. DEFINICIÓN DE NUTRIENTES (4 NIVELES)
// ==========================================
const NUTRIENTES_META = [
  // Nivel 1: Macros y Agua
  { id: 'agua', nombre: 'Agua', unidad: 'ml', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 5000, desc: 'Transporta nutrientes, regula la temperatura y mantiene el rendimiento físico y mental.' },
  { id: 'kcal', nombre: 'Calorías', unidad: 'kcal', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 3800, desc: 'Energía total del día. Si entrenás o crecés, necesitás cubrirlas para construir tejido.' },
  { id: 'prot', nombre: 'Proteínas', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 200, desc: 'Ladrillos para reparar y hacer crecer músculos, tendones, piel y enzimas.' },
  { id: 'carb', nombre: 'Carbohidratos', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 500, desc: 'Combustible principal del cerebro y de los entrenamientos intensos (glucógeno).' },
  { id: 'grasas', nombre: 'Grasas totales', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 130, desc: 'Clave para producir hormonas (como testosterona) y absorber vitaminas A, D, E y K.' },
  { id: 'fibra', nombre: 'Fibra', unidad: 'g', nivel: 'Nivel 1: Macros y Agua', maxSeguro: 65, desc: 'Alimenta la microbiota intestinal, mejora la digestión y estabiliza la energía.' },

  // Nivel 2: Electrolitos y Minerales Críticos
  { id: 'potasio', nombre: 'Potasio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 6000, desc: 'Evita calambres, regula la contracción muscular y equilibra el sodio.' },
  { id: 'magnesio', nombre: 'Magnesio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 800, desc: 'Participa en +300 reacciones: relajación muscular, sueño profundo y energía celular.' },
  { id: 'hierro', nombre: 'Hierro', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 45, desc: 'Lleva oxígeno en la sangre a los músculos y el cerebro. Su falta da cansancio.' },
  { id: 'calcio', nombre: 'Calcio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 2500, desc: 'Fundamental a los 16 años para alcanzar el pico máximo de densidad ósea.' },
  { id: 'zinc', nombre: 'Zinc', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 35, desc: 'Refuerza el sistema inmune, la cicatrización y la síntesis de proteínas.' },
  { id: 'sodio', nombre: 'Sodio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', maxSeguro: 2300, esLimite: true, desc: 'Necesario para hidratación y nervios, pero en exceso retiene líquidos y sube la presión.' },

  // Nivel 3: Vitaminas Esenciales
  { id: 'vitD', nombre: 'Vitamina D', unidad: 'UI', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: 4000, desc: 'Actúa como hormona: fija el calcio en huesos, mejora fuerza y estado de ánimo. 15 min de sol dan ~600-1000 UI.' },
  { id: 'vitC', nombre: 'Vitamina C', unidad: 'mg', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: 2000, desc: 'Antioxidante, forma colágeno y triplica la absorción del hierro vegetal.' },
  { id: 'vitB12', nombre: 'Vitamina B12', unidad: 'mcg', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: null, desc: 'Esencial para glóbulos rojos y sistema nervioso. El exceso se elimina por orina (sin límite tóxico).' },
  { id: 'vitA', nombre: 'Vitamina A', unidad: 'mcg', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: 2800, desc: 'Clave para la vista nocturna, piel sana y defensas.' },
  { id: 'complejoB', nombre: 'Complejo B (B1/B6/B9)', unidad: '%IDR', nivel: 'Nivel 3: Vitaminas Esenciales', maxSeguro: null, desc: 'Convierte la comida que comés en energía utilizable (ATP). Hidrosoluble: no se acumula.' },

  // Nivel 4: Micronutrientes Específicos
  { id: 'vitE', nombre: 'Vitamina E', unidad: 'mg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 800, desc: 'Protege las membranas celulares del daño oxidativo tras entrenar.' },
  { id: 'vitK', nombre: 'Vitamina K', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: null, desc: 'Coagulación normal y guía el calcio hacia los huesos en lugar de las arterias.' },
  { id: 'omega3', nombre: 'Omega-3', unidad: 'mg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 5000, desc: 'Antiinflamatorio natural, mejora la concentración, memoria y salud cardiovascular.' },
  { id: 'selenio', nombre: 'Selenio', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 400, desc: 'Regula la glándula tiroides y el metabolismo.' },
  { id: 'yodo', nombre: 'Yodo', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos', maxSeguro: 900, desc: 'Indispensable para hormonas tiroideas y energía diaria.' }
];


// ==========================================
// 2. ALIMENTOS RÁPIDOS INICIALES
// ==========================================
const ALIMENTOS_DEFAULT = [
  { id: 'agua', nombre: '💧 Agua (1 vaso)', porcion: '250 ml', valores: { agua: 250 } },
  { id: 'sol', nombre: '☀️ Sol 15 min', porcion: 'Exposición directa', valores: { vitD: 600 } },
  { id: 'banana', nombre: '🍌 Banana', porcion: '1 mediana (120g)', valores: { agua: 90, kcal: 105, prot: 1.3, carb: 27, grasas: 0.4, fibra: 3.1, potasio: 422, magnesio: 32, hierro: 0.3, calcio: 6, zinc: 0.2, sodio: 1, vitC: 10.3, vitA: 4, complejoB: 22, vitE: 0.1, vitK: 0.6, omega3: 32, selenio: 1.2 } },
  { id: 'huevo', nombre: '🥚 Huevo entero', porcion: '1 unidad (60g)', valores: { agua: 45, kcal: 78, prot: 6.3, carb: 0.6, grasas: 5.3, fibra: 0, potasio: 69, magnesio: 6, hierro: 0.9, calcio: 28, zinc: 0.6, sodio: 71, vitD: 44, vitB12: 0.6, vitA: 80, complejoB: 14, vitE: 0.5, vitK: 0.2, omega3: 40, selenio: 15.4, yodo: 24 } },
  { id: 'pollo', nombre: '🍗 Pechuga de pollo', porcion: '150 g cocida', valores: { agua: 98, kcal: 248, prot: 46.5, carb: 0, grasas: 5.4, fibra: 0, potasio: 384, magnesio: 43, hierro: 1.5, calcio: 22, zinc: 1.5, sodio: 111, vitD: 5, vitB12: 0.5, vitA: 9, complejoB: 45, vitE: 0.4, vitK: 0.5, omega3: 90, selenio: 41, yodo: 10 } },
  { id: 'carne', nombre: '🥩 Carne vacuna', porcion: '150 g magra', valores: { agua: 95, kcal: 280, prot: 42, carb: 0, grasas: 11, fibra: 0, potasio: 480, magnesio: 34, hierro: 3.8, calcio: 18, zinc: 7.2, sodio: 95, vitD: 7, vitB12: 3.6, vitA: 5, complejoB: 38, vitE: 0.6, vitK: 1.8, omega3: 60, selenio: 33, yodo: 12 } },
  { id: 'pan', nombre: '🍞 Pan (2 rebanadas)', porcion: '60 g', valores: { agua: 22, kcal: 160, prot: 5.4, carb: 30, grasas: 2, fibra: 2.2, potasio: 75, magnesio: 18, hierro: 2.1, calcio: 75, zinc: 0.6, sodio: 290, complejoB: 18, vitE: 0.2, selenio: 14, yodo: 15 } },
  { id: 'fideos', nombre: '🍝 Plato de fideos', porcion: '200 g cocidos', valores: { agua: 125, kcal: 280, prot: 10, carb: 56, grasas: 1.8, fibra: 3.2, potasio: 88, magnesio: 36, hierro: 2.4, calcio: 14, zinc: 1.1, sodio: 12, complejoB: 25, vitE: 0.2, selenio: 45 } },
  { id: 'leche', nombre: '🥛 Leche (1 taza)', porcion: '250 ml', valores: { agua: 220, kcal: 150, prot: 8, carb: 12, grasas: 8, fibra: 0, potasio: 360, magnesio: 27, hierro: 0.1, calcio: 300, zinc: 1, sodio: 105, vitD: 100, vitB12: 1.2, vitA: 115, complejoB: 18, vitE: 0.2, vitK: 0.8, omega3: 75, selenio: 9, yodo: 55 } },
  { id: 'masitas', nombre: '🍪 Masitas / Galletitas', porcion: '4 unidades (40g)', valores: { agua: 2, kcal: 185, prot: 2.4, carb: 27, grasas: 7.5, fibra: 0.8, potasio: 45, magnesio: 9, hierro: 1.1, calcio: 15, zinc: 0.3, sodio: 165, complejoB: 8, vitE: 0.5, selenio: 4 } }
];

// ==========================================
// 3. CÁLCULO DE METAS DINÁMICAS (60kg / 16 años)
// ==========================================
function calcularMetasPorPerfil(peso, edad, factorActividad, ajusteKcal = 0) {
  const agua = Math.round(peso * 35);
  const tmb = (10 * peso) + (6.25 * 170) - (5 * edad) + 5;
  const kcal = Math.round(tmb * factorActividad) + ajusteKcal; // <-- acá se suma +300 o -300
  const prot = Math.round(peso * 1.8);
  const grasas = Math.round((kcal * 0.28) / 9);
  const carb = Math.round((kcal - (prot * 4) - (grasas * 9)) / 4);
  const fibra = Math.round((kcal / 1000) * 14);
  // ... el resto de la función queda exactamente igual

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
const STORAGE_KEY = 'nutriapp_data_v1';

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
    // Verificar reinicio automático a las 00:00
    if (data.fechaActual !== hoy) {
      if (data.registrosHoy && data.registrosHoy.length > 0) {
        data.historial7d = data.historial7d || {};
        data.historial7d[data.fechaActual] = sumarNutrientes(data.registrosHoy);
        // Mantener solo los últimos 7 días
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

  const perfilInicial = { peso: 60, edad: 16, actividad: 1.55 };
  return {
    fechaActual: hoy,
    perfil: perfilInicial,
    metas: calcularMetasPorPerfil(perfilInicial.peso, perfilInicial.edad, perfilInicial.actividad),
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

// ==========================================
// 5. LÓGICA DE CÁLCULO Y SUGERIDOR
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
  // Priorizar agua, proteínas, potasio, magnesio, hierro, calcio, vitD
  const prioridades = ['agua', 'prot', 'potasio', 'magnesio', 'hierro', 'calcio', 'vitD', 'fibra'];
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
  // Buscar alimento rápido que más aporte de ese nutriente
  let mejorAlimento = null;
  let maxAporte = 0;

  state.alimentos.forEach(al => {
    const aporte = al.valores[mayorDeficit.id] || 0;
    if (aporte > maxAporte) {
      maxAporte = aporte;
      mejorAlimento = al;
    }
  });

  const faltanteRedondeado = Math.round(mayorDeficit.faltante * 10) / 10;
  if (mejorAlimento && maxAporte > 0) {
    const porciones = Math.max(1, Math.round((mayorDeficit.faltante / maxAporte) * 10) / 10);
    return `💡 Te faltan <strong>${faltanteRedondeado} ${infoNut.unidad} de ${infoNut.nombre}</strong> ≈ <strong>${porciones}x ${mejorAlimento.nombre}</strong>.`;
  }

  return `💡 Hoy te faltan <strong>${faltanteRedondeado} ${infoNut.unidad} de ${infoNut.nombre}</strong>.`;
}

// ==========================================
// 6. RENDERIZADO DE INTERFAZ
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

function renderTodo() {
  const totales = sumarNutrientes(state.registrosHoy);

  // Fecha y Resumen superior
  document.getElementById('fecha-hoy').textContent = `Hoy (${state.fechaActual}) • ${state.perfil.peso} kg`;
  document.getElementById('res-agua').textContent = `${Math.round(totales.agua)} / ${state.metas.agua} ml`;
  document.getElementById('res-kcal').textContent = `${Math.round(totales.kcal)} / ${state.metas.kcal}`;
  document.getElementById('res-prot').textContent = `${Math.round(totales.prot)} / ${state.metas.prot} g`;
  document.getElementById('res-vitd').textContent = `${Math.round(totales.vitD)} / ${state.metas.vitD} UI`;

  document.getElementById('inp-peso').value = state.perfil.peso;
  document.getElementById('inp-edad').value = state.perfil.edad;
  document.getElementById('inp-actividad').value = String(state.perfil.actividad);
  document.getElementById('inp-objetivo').value = String(state.perfil.objetivo || 0); // <-- agregá esta línea


  // Botón deshacer
  document.getElementById('btn-deshacer').disabled = state.registrosHoy.length === 0;

  // Sugeridor
  document.getElementById('sugeridor-box').innerHTML = generarSugerencia(totales);

  // Grilla de alimentos rápidos
  const grid = document.getElementById('grid-alimentos');
  grid.innerHTML = '';
  state.alimentos.forEach((al, index) => {
    const btn = document.createElement('div');
    btn.className = 'btn-alimento';
    const kcal = al.valores.kcal ? `${Math.round(al.valores.kcal * multiplicadorActual)} kcal` : '';
    const agua = al.valores.agua && !al.valores.kcal ? `${al.valores.agua * multiplicadorActual} ml` : '';
    const vitD = al.valores.vitD && !al.valores.kcal ? `${al.valores.vitD * multiplicadorActual} UI Vit D` : '';
    const sub = [kcal, agua, vitD, al.porcion].filter(Boolean).join(' • ');

    btn.innerHTML = `
      <span class="titulo-item">${al.nombre} ${multiplicadorActual > 1 ? `(x${multiplicadorActual})` : ''}</span>
      <span class="detalle-item">${sub}</span>
      ${modoEdicionBotones ? '<button class="btn-eliminar-item" title="Eliminar">✖</button>' : ''}
    `;

    btn.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-eliminar-item')) {
        state.alimentos.splice(index, 1);
        guardarEstado();
        renderTodo();
        return;
      }
      registrarAlimento(al);
    });
    grid.appendChild(btn);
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

  // Pestaña Nutrientes (4 niveles)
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

    // Escala visual: si tiene maxSeguro, la barra llega hasta maxSeguro; si no, hasta meta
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

  // Perfil y Metas manuales
  document.getElementById('inp-peso').value = state.perfil.peso;
  document.getElementById('inp-edad').value = state.perfil.edad;
  document.getElementById('inp-actividad').value = String(state.perfil.actividad);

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

// Deshacer
document.getElementById('btn-deshacer').addEventListener('click', () => {
  if (state.registrosHoy.length > 0) {
    const eliminado = state.registrosHoy.pop();
    guardarEstado();
    renderTodo();
    mostrarToast(`↩️ Deshecho: ${eliminado.nombre}`);
  }
});

// Modo editar botones
document.getElementById('btn-toggle-editar-botones').addEventListener('click', (e) => {
  modoEdicionBotones = !modoEdicionBotones;
  e.target.textContent = modoEdicionBotones ? '✅ Listo' : '✏️ Editar botones';
  renderTodo();
});

// Recalcular metas según perfil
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

// Modal IA / JSON
const modalIA = document.getElementById('modal-ia');
document.getElementById('btn-abrir-ia').addEventListener('click', () => modalIA.classList.remove('hidden'));
document.getElementById('btn-cerrar-modal').addEventListener('click', () => modalIA.classList.add('hidden'));

document.getElementById('btn-copiar-prompt').addEventListener('click', () => {
  const promptIA = `Actuá como nutricionista. Devolveme ÚNICAMENTE un JSON válido (sin texto extra ni markdown) con los valores nutricionales aproximados para esta comida: [ESCRIBÍ ACÁ TU COMIDA Y CANTIDAD]. Usá exactamente esta estructura y claves (poné 0 si no aplica): {"nombre":"🍽️ Nombre corto","porcion":"ej. 1 plato (250g)","valores":{"agua":0,"kcal":0,"prot":0,"carb":0,"grasas":0,"fibra":0,"potasio":0,"magnesio":0,"hierro":0,"calcio":0,"zinc":0,"sodio":0,"vitD":0,"vitC":0,"vitB12":0,"vitA":0,"complejoB":0,"vitE":0,"vitK":0,"omega3":0,"selenio":0,"yodo":0}}`;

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
      nombre: obj.nombre,
      porcion: obj.porcion || '1 porción',
      valores: obj.valores
    });
    guardarEstado();
    renderTodo();
    document.getElementById('txt-json-comida').value = '';
    modalIA.classList.add('hidden');
    mostrarToast(`✅ Agregado: ${obj.nombre}`);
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

// Registro de Service Worker PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// ==========================================
// 8. DETALLE AL TOCAR BARRA DE NUTRIENTE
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
    contFuentes.innerHTML = '<p class="texto-suave">Ningún botón rápido actual aporta este nutriente.</p>';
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
// 9. PESTAÑA APRENDER (CAPÍTULOS DIDÁCTICOS)
// ==========================================
const CAPITULOS_APRENDER = [
  {
    titulo: '☀️ ¿Qué son las UI del Sol y cuánta Vitamina D necesito?',
    tags: 'sol vitamina d ui rayos uvb tiempo',
    html: `<p><strong>UI</strong> significa <em>Unidades Internacionales</em> y mide la actividad biológica de vitaminas como la D.</p>
    <ul>
      <li><strong>Meta diaria (16 años):</strong> 600 UI.</li>
      <li><strong>15 minutos de sol directo</strong> (brazos y piernas, sin protector, cerca del mediodía) fabrican entre <strong>600 y 1.000 UI</strong>. ¡Con eso ya cubrís el día!</li>
      <li><strong>¿Y si tomo 2 horas de sol?</strong> Tu piel tiene un freno natural y deja de producir Vitamina D extra (no te intoxicás por el sol), aunque sí podés quemarte la piel. El tope de <strong>4.000 UI</strong> aplica sobre todo si tomás suplementos en gotas/pastillas.</li>
    </ul>`
  },
  {
    titulo: '🥩 ¿Qué aporta cada alimento básico de tu día?',
    tags: 'carne pollo huevo banana leche fideos pan proteina',
    html: `<ul>
      <li><strong>🍗 Pechuga de pollo (150g):</strong> ~46g de proteína pura, muy poca grasa y vitaminas del complejo B.</li>
      <li><strong>🥩 Carne vacuna (150g):</strong> ~42g de proteína + <strong>Hierro hemo</strong> (el que mejor se absorbe), <strong>Zinc</strong> y <strong>Vitamina B12</strong>.</li>
      <li><strong>🥚 Huevo (1 unidad):</strong> ~6.3g de proteína de máxima calidad, grasas saludables, Vitamina D, A, B12 y colina para el cerebro.</li>
      <li><strong>🍌 Banana (1 unidad):</strong> ~27g de carbohidratos de rápida energía + <strong>422 mg de Potasio</strong> y Vitamina B6.</li>
      <li><strong>🥛 Leche (1 taza):</strong> ~8g de proteína + <strong>300 mg de Calcio</strong>, Yodo y Vitamina B12.</li>
    </ul>`
  },
  {
    titulo: '💪 ¿Para qué sirve cada nutriente en el cuerpo?',
    tags: 'proteina carbohidratos grasas musculo energia hormonas',
    html: `<ul>
      <li><strong>Proteínas:</strong> Reparan las micro-roturas del entrenamiento y construyen músculo nuevo.</li>
      <li><strong>Carbohidratos:</strong> Llenan los depósitos de glucógeno muscular para que rindas fuerte al entrenar y estudiar.</li>
      <li><strong>Grasas:</strong> Son la materia prima para fabricar hormonas clave en la adolescencia.</li>
      <li><strong>Potasio y Magnesio:</strong> Permiten que el músculo se contraiga y relaje sin calambres.</li>
    </ul>`
  },
  {
    titulo: '⚡ Combos inteligentes (Sinergias nutricionales)',
    tags: 'hierro vitamina c absorber calcio cafe',
    html: `<p>Algunos nutrientes se ayudan (o se bloquean) entre sí:</p>
    <ul>
      <li><strong>Hierro + Vitamina C:</strong> Tomar jugo de naranja o comer fruta después de comidas con hierro multiplica su absorción.</li>
      <li><strong>Calcio vs. Hierro:</strong> Si tomás mucha leche junto con carne o lentejas, el calcio compite con el hierro.</li>
      <li><strong>Vitamina D + Grasas:</strong> La Vitamina D es liposoluble; se absorbe mucho mejor junto a comidas con algo de grasa (como huevo o carne).</li>
    </ul>`
  },
  {
    titulo: '🧪 Vitaminas que se acumulan vs. las que se eliminan',
    tags: 'b12 vitamina c exceso limite verde rojo',
    html: `<p>¿Por qué algunas barras de NutriApp no se ponen rojas aunque te pases?</p>
    <ul>
      <li><strong>Hidrosolubles (Complejo B y Vitamina C):</strong> Se disuelven en agua. Si comés B12 de más en un asado, tu cuerpo usa lo que necesita y elimina el resto por orina.</li>
      <li><strong>Liposolubles (A, D, E, K) y Minerales (Hierro, Sodio):</strong> Se almacenan en el hígado o tejidos, por eso tienen un tope máximo seguro (barra amarilla/roja).</li>
    </ul>`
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
renderCapitulos();


// Inicializar
renderTodo();
