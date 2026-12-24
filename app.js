// ==========================================
// 1. DEFINICIÓN DE NUTRIENTES (4 NIVELES)
// ==========================================
const NUTRIENTES_META = [
  // Nivel 1: Macros y Agua
  { id: 'agua', nombre: 'Agua', unidad: 'ml', nivel: 'Nivel 1: Macros y Agua' },
  { id: 'kcal', nombre: 'Calorías', unidad: 'kcal', nivel: 'Nivel 1: Macros y Agua' },
  { id: 'prot', nombre: 'Proteínas', unidad: 'g', nivel: 'Nivel 1: Macros y Agua' },
  { id: 'carb', nombre: 'Carbohidratos', unidad: 'g', nivel: 'Nivel 1: Macros y Agua' },
  { id: 'grasas', nombre: 'Grasas totales', unidad: 'g', nivel: 'Nivel 1: Macros y Agua' },
  { id: 'fibra', nombre: 'Fibra', unidad: 'g', nivel: 'Nivel 1: Macros y Agua' },

  // Nivel 2: Electrolitos y Minerales Críticos
  { id: 'potasio', nombre: 'Potasio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos' },
  { id: 'magnesio', nombre: 'Magnesio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos' },
  { id: 'hierro', nombre: 'Hierro', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos' },
  { id: 'calcio', nombre: 'Calcio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos' },
  { id: 'zinc', nombre: 'Zinc', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos' },
  { id: 'sodio', nombre: 'Sodio', unidad: 'mg', nivel: 'Nivel 2: Electrolitos y Minerales Críticos', esLimite: true },

  // Nivel 3: Vitaminas Esenciales
  { id: 'vitD', nombre: 'Vitamina D', unidad: 'UI', nivel: 'Nivel 3: Vitaminas Esenciales' },
  { id: 'vitC', nombre: 'Vitamina C', unidad: 'mg', nivel: 'Nivel 3: Vitaminas Esenciales' },
  { id: 'vitB12', nombre: 'Vitamina B12', unidad: 'mcg', nivel: 'Nivel 3: Vitaminas Esenciales' },
  { id: 'vitA', nombre: 'Vitamina A', unidad: 'mcg', nivel: 'Nivel 3: Vitaminas Esenciales' },
  { id: 'complejoB', nombre: 'Complejo B (B1/B6/B9)', unidad: '%IDR', nivel: 'Nivel 3: Vitaminas Esenciales' },

  // Nivel 4: Micronutrientes Específicos
  { id: 'vitE', nombre: 'Vitamina E', unidad: 'mg', nivel: 'Nivel 4: Micronutrientes Específicos' },
  { id: 'vitK', nombre: 'Vitamina K', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos' },
  { id: 'omega3', nombre: 'Omega-3', unidad: 'mg', nivel: 'Nivel 4: Micronutrientes Específicos' },
  { id: 'selenio', nombre: 'Selenio', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos' },
  { id: 'yodo', nombre: 'Yodo', unidad: 'mcg', nivel: 'Nivel 4: Micronutrientes Específicos' }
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
function calcularMetasPorPerfil(peso, edad, factorActividad) {
  // Agua: ~35 ml por kg
  const agua = Math.round(peso * 35);
  // TMB estimada juvenil/adulto joven + factor actividad
  const tmb = (10 * peso) + (6.25 * 170) - (5 * edad) + 5;
  const kcal = Math.round(tmb * factorActividad);
  // Proteína: 1.8 g/kg (ideal crecimiento + entrenamiento)
  const prot = Math.round(peso * 1.8);
  // Grasas: ~28% de kcal
  const grasas = Math.round((kcal * 0.28) / 9);
  // Carbos: resto de kcal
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
    const pct = Math.min(100, Math.round((actual / meta) * 100));
    const diff = Math.round((meta - actual) * 10) / 10;

    let estadoTexto = `Faltan ${diff} ${n.unidad}`;
    let claseEstado = '';
    let claseBarra = '';

    if (n.esLimite) {
      if (actual > meta) {
        estadoTexto = `⚠️ Te pasaste por ${Math.abs(diff)} ${n.unidad}`;
        claseEstado = 'exceso';
        claseBarra = 'danger';
      } else {
        estadoTexto = `Margen disponible: ${diff} ${n.unidad}`;
        if (pct > 80) claseBarra = 'warn';
      }
    } else if (diff <= 0) {
      estadoTexto = `✅ Meta alcanzada (+${Math.abs(diff)} ${n.unidad})`;
      claseEstado = 'ok';
    }

    const row = document.createElement('div');
    row.className = 'nutriente-row';
    row.innerHTML = `
      <div class="nutriente-top">
        <strong>${n.nombre}</strong>
        <span>${actual} / ${meta} ${n.unidad} (${pct}%)</span>
      </div>
      <div class="progress-bg">
        <div class="progress-fill ${claseBarra}" style="width: ${pct}%"></div>
      </div>
      <div class="nutriente-faltante ${claseEstado}" style="margin-top:4px">${estadoTexto}</div>
    `;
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
  state.perfil = { peso, edad, actividad };
  state.metas = calcularMetasPorPerfil(peso, edad, actividad);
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

// Inicializar
renderTodo();
