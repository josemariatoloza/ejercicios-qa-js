// 06 — try/catch: respuestas que pueden venir rotas
// Temas: try/catch, throw new Error, JSON.parse
// Cómo correrlo: node ejercicios/06-try-catch-json.js

const { verificar, resumen } = require('../verificar');

// 1) Recibís el texto de una respuesta. Intentá convertirlo con JSON.parse(texto).
//    - Si funciona, devolvé { ok: true, datos: <lo que parseaste> }
//    - Si explota, devolvé { ok: false, error: 'JSON inválido' }
//    Pista: el JSON.parse va DENTRO del try.
function parsearRespuesta(texto) {
  try{
    return {ok: true, datos: JSON.parse(texto)};
  } catch(error){
    return {ok: false, error: 'JSON inválido'};
  }
}

// 2) Devolvé el valor de un campo del objeto. Si el campo NO existe,
//    lanzá un error con: throw new Error(`Falta el campo: ${campo}`)
function campoObligatorio(objeto, campo) {
  if(!(campo in objeto)){
    throw new Error(`Falta el campo: ${campo}`);
  }

  return objeto[campo];
}

// 3) Usá campoObligatorio dentro de un try/catch:
//    - si el campo existe, devolvé su valor
//    - si se lanzó el error, devolvé el MENSAJE del error (error.message)
function leerCampoSeguro(objeto, campo) {
  try{
    return campoObligatorio(objeto, campo);
  }catch(error){
    return error.message;
  }
}

// ---------- Tests ----------
verificar('JSON válido', parsearRespuesta('{"id": 1, "nombre": "Ana"}'), { ok: true, datos: { id: 1, nombre: 'Ana' } });
verificar('JSON roto', parsearRespuesta('{"id": 1, nombre: '), { ok: false, error: 'JSON inválido' });
verificar('Texto que no es JSON', parsearRespuesta('Internal Server Error'), { ok: false, error: 'JSON inválido' });

const usuario = { id: 7, email: 'ana@mail.com' };
verificar('Campo que existe', campoObligatorio(usuario, 'email'), 'ana@mail.com');
verificar('Leer campo seguro que existe', leerCampoSeguro(usuario, 'id'), 7);
verificar('Leer campo seguro que NO existe', leerCampoSeguro(usuario, 'telefono'), 'Falta el campo: telefono');
const raro = { id: 0, apodo: '' };
verificar('Campo con valor 0 existe', campoObligatorio(raro, 'id'), 0); //Agregado 
verificar('Campo con string vacío existe', campoObligatorio(raro, 'apodo'), ''); //Agregado
resumen();