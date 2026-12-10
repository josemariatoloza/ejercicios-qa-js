// verificar.js — tu mini "expect" casero.
// No hace falta que lo modifiques. Cada ejercicio lo importa con:
//   const { verificar, resumen } = require('../verificar');

let pasaron = 0;
let fallaron = 0;

function verificar(descripcion, obtenido, esperado) {
  // Si te paso una función (() => ...), la ejecuto acá adentro:
  // así, si tu código todavía explota, se marca como fallido y el resto sigue corriendo.
  if (typeof obtenido === 'function') {
    try {
      obtenido = obtenido();
    } catch (error) {
      fallaron++;
      console.log(`❌ ${descripcion}`);
      console.log(`   explotó con el error: ${error.message}`);
      return;
    }
  }
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (ok) {
    pasaron++;
    console.log(`✅ ${descripcion}`);
  } else {
    fallaron++;
    console.log(`❌ ${descripcion}`);
    console.log(`   esperado: ${JSON.stringify(esperado)}`);
    console.log(`   obtenido: ${JSON.stringify(obtenido)}`);
  }
}

function resumen() {
  console.log(`\nResultado: ${pasaron} pasaron, ${fallaron} fallaron`);
}

module.exports = { verificar, resumen };
