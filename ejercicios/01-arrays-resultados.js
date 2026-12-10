// 01 — Arrays y métodos: analizar los resultados de una corrida de tests
// Temas: filter, map, find, some, forEach / reduce
// Cómo correrlo: node ejercicios/01-arrays-resultados.js

const { verificar, resumen } = require('../verificar');

// Resultados de una corrida de regresión (datos de prueba)
const resultados = [
  { id: 'TC-01', nombre: 'Login correcto',          modulo: 'Login',   estado: 'passed',  duracionMs: 1200 },
  { id: 'TC-02', nombre: 'Login con password vacío', modulo: 'Login',   estado: 'failed',  duracionMs: 800 },
  { id: 'TC-03', nombre: 'Crear ticket',            modulo: 'Tickets', estado: 'passed',  duracionMs: 2500 },
  { id: 'TC-04', nombre: 'Adjuntar archivo',        modulo: 'Tickets', estado: 'skipped', duracionMs: 0 },
  { id: 'TC-05', nombre: 'Cerrar ticket',           modulo: 'Tickets', estado: 'failed',  duracionMs: 1900 },
  { id: 'TC-06', nombre: 'Sincronizar con Jira',    modulo: 'Integraciones', estado: 'passed', duracionMs: 4100 },
];

// 1) Devolvé cuántos tests tienen el estado recibido.
//    Pista: filter + .length
function contarPorEstado(lista, estado) {
  // TODO
}

// 2) Devolvé un array SOLO con los nombres de los tests fallidos.
//    Pista: filter y después map
function nombresFallidos(lista) {
  // TODO
}

// 3) Devolvé el test completo (el objeto) que tenga ese id.
//    Si no existe, devolvé undefined. Pista: find
function buscarPorId(lista, id) {
  // TODO
}

// 4) Devolvé true si hay AL MENOS un test fallido en el módulo recibido.
//    Pista: some
function hayFallosEnModulo(lista, modulo) {
  // TODO
}

// 5) Devolvé la duración total en segundos (los ms divididos 1000).
//    Pista: forEach sumando en una variable, o reduce
function duracionTotalSegundos(lista) {
  // TODO
}

// ---------- Tests: no los modifiques, hacé que pasen ----------
verificar('Hay 3 tests passed', contarPorEstado(resultados, 'passed'), 3);
verificar('Hay 2 tests failed', contarPorEstado(resultados, 'failed'), 2);
verificar('No hay tests "blocked"', contarPorEstado(resultados, 'blocked'), 0);
verificar('Nombres de los fallidos', nombresFallidos(resultados), ['Login con password vacío', 'Cerrar ticket']);
verificar('Buscar TC-03', buscarPorId(resultados, 'TC-03')?.nombre, 'Crear ticket');
verificar('Buscar un id que no existe', buscarPorId(resultados, 'TC-99'), undefined);
verificar('Tickets tiene fallos', hayFallosEnModulo(resultados, 'Tickets'), true);
verificar('Integraciones no tiene fallos', hayFallosEnModulo(resultados, 'Integraciones'), false);
verificar('Duración total: 10.5 s', duracionTotalSegundos(resultados), 10.5);
resumen();
