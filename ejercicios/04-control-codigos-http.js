// 04 — Estructuras de control: interpretar códigos de estado HTTP
// Temas: if/else o switch, loops, objetos como contadores
// Cómo correrlo: node ejercicios/04-control-codigos-http.js

const { verificar, resumen } = require('../verificar');

// 1) Devolvé una categoría según el código de estado:
//    200 a 299 -> 'exito'
//    401 o 403 -> 'sin permiso'
//    404       -> 'no encontrado'
//    otros 400 a 499 -> 'error del cliente'
//    500 a 599 -> 'error del servidor'
//    cualquier otro -> 'desconocido'
//    Ojo con el ORDEN de los if: 401 también está entre 400 y 499.
function categoriaStatus(codigo) {
  
  if(codigo >= 200 && codigo <= 299) return 'exito';
  if(codigo === 401 || codigo === 403) return 'sin permiso';
  if(codigo === 404) return 'no encontrado';
  if(codigo >= 400 && codigo <= 499) return 'error del cliente';
  if(codigo >= 500 && codigo <= 599) return 'error del servidor';

  return 'desconocido';
}

// 2) Recibís un array de códigos. Devolvé un objeto que cuente cuántos hay
//    de cada categoría (usá la función de arriba).
//    Ejemplo: [200, 404, 200] -> { 'exito': 2, 'no encontrado': 1 }
//    Pista: recorré con for...of o forEach y sumá en un objeto vacío.
function contarCategorias(codigos) {
  const totales = { };
  codigos.forEach(codigo => {
    const categoria = categoriaStatus(codigo);
    totales[categoria] = (totales[categoria] || 0) + 1; 
  });

  return totales;
}

// ---------- Tests ----------
verificar('200 es éxito', categoriaStatus(200), 'exito');
verificar('201 es éxito', categoriaStatus(201), 'exito');
verificar('299 es éxito (frontera)', categoriaStatus(299), 'exito');
verificar('401 es sin permiso', categoriaStatus(401), 'sin permiso');
verificar('403 es sin permiso', categoriaStatus(403), 'sin permiso');
verificar('404 es no encontrado', categoriaStatus(404), 'no encontrado');
verificar('400 es error del cliente', categoriaStatus(400), 'error del cliente');
verificar('500 es error del servidor', categoriaStatus(500), 'error del servidor');
verificar('600 es desconocido', categoriaStatus(600), 'desconocido');
verificar('302 es desconocido (redirección)', categoriaStatus(302), 'desconocido'); //Agregado por mí
verificar('Contar categorías',
  contarCategorias([200, 201, 404, 500, 401, 200]),
  { 'exito': 3, 'no encontrado': 1, 'error del servidor': 1, 'sin permiso': 1 });
resumen();
