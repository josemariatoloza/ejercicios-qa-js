// 07 — Promesas y async/await: una API que tarda en responder
// Temas: Promise, async, await, try/catch con await, Promise.all
// Cómo correrlo: node ejercicios/07-async-api-simulada.js
//
// Este es EL ejercicio más importante antes de Playwright.
// Tomátelo con calma y no te preocupes si tarda.

const { verificar, resumen } = require('../verificar');

// ---- API simulada. NO la modifiques. ----
// Responde después de un ratito, como una API de verdad.
function apiSimulada(ruta) {
  const respuestas = {
    '/usuarios/1': { status: 200, body: { id: 1, nombre: 'Ana', activo: true } },
    '/usuarios/2': { status: 200, body: { id: 2, nombre: 'Luis', activo: false } },
    '/usuarios/99': { status: 404, body: { error: 'No encontrado' } },
    '/salud': { status: 200, body: { ok: true } },
  };
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ruta === '/caida') reject(new Error('Sin conexión'));
      else resolve(respuestas[ruta] || { status: 404, body: {} });
    }, 300);
  });
}
// -----------------------------------------

// 1) Pedí '/usuarios/' + id con await y devolvé SOLO el nombre del usuario.
//    Si el status no es 200, devolvé null.
async function obtenerNombre(id) {
  const ruta = `/usuarios/${id}`;
  const respuesta = await apiSimulada(ruta);
  if(respuesta.status !== 200) return null;
  return respuesta.body.nombre;
}

// 2) Pedí la ruta con await dentro de un try/catch:
//    - si responde, devolvé el status (un número)
//    - si la promesa se rechaza (error), devolvé 'error de red'
async function statusSeguro(ruta) {
  try{
    const respuesta = await apiSimulada(ruta);
    return respuesta.status;
  } catch( error ){
    return 'error de red';
  }
}

// 3) Recibís un array de rutas. Pedilas TODAS EN PARALELO con Promise.all
//    y devolvé un array solo con los status, en el mismo orden.
//    Pista: rutas.map(ruta => apiSimulada(ruta)) te da un array de promesas.
async function statusDeTodas(rutas) {
  
  const promesas = rutas.map( ruta => apiSimulada(ruta));
  const resultados = await Promise.all(promesas);
  return resultados.map(respuesta => respuesta.status);
}

// ---------- Tests (fijate que también usan await) ----------
async function correrTests() {
  verificar('Nombre del usuario 1', await obtenerNombre(1), 'Ana');
  verificar('Nombre del usuario 2', await obtenerNombre(2), 'Luis');
  verificar('Usuario inexistente devuelve null', await obtenerNombre(99), null);
  verificar('Status de /salud', await statusSeguro('/salud'), 200);
  verificar('Status de una ruta que no existe', await statusSeguro('/nada'), 404);
  verificar('API caída', await statusSeguro('/caida'), 'error de red');
  verificar('Varias rutas en paralelo',
    await statusDeTodas(['/salud', '/usuarios/1', '/usuarios/99']),
    [200, 200, 404]);
  resumen();
}

correrTests();
