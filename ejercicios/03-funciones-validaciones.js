// 03 — Funciones y validaciones: partición de equivalencia y valores frontera
// Temas: funciones, return, if/else, métodos de strings
// Cómo correrlo: node ejercicios/03-funciones-validaciones.js
//
// Acá vas a programar las reglas que normalmente probás a mano.
// Fijate que los tests usan VALORES FRONTERA (7 y 8 caracteres, por ejemplo).

const { verificar, resumen } = require('../verificar');

// 1) Un email es válido si:
//    - no está vacío (ignorando espacios al principio y al final: .trim())
//    - tiene exactamente un "@"
//    - después del "@" hay al menos un "."
//    Devolvé true o false.
function emailValido(email) {
  // TODO
}

// 2) Una contraseña es válida si:
//    - tiene entre 8 y 20 caracteres (ambos incluidos)
//    - tiene al menos un número
//    - tiene al menos una letra mayúscula
//    Devolvé un array con los errores encontrados, usando EXACTAMENTE estos textos:
//    'largo', 'numero', 'mayuscula'. Si es válida, devolvé [].
//    Pista: /[0-9]/.test(texto) y /[A-Z]/.test(texto) devuelven true o false.
function erroresPassword(password) {
  // TODO
}

// ---------- Tests ----------
// Emails
verificar('Email correcto', emailValido('jose@mail.com'), true);
verificar('Email vacío', emailValido(''), false);
verificar('Email solo espacios', emailValido('   '), false);
verificar('Email sin @', emailValido('josemail.com'), false);
verificar('Email con dos @', emailValido('jose@@mail.com'), false);
verificar('Email sin punto después del @', emailValido('jose@mail'), false);

// Contraseñas: valores frontera del largo
verificar('7 caracteres (frontera inferior - 1)', erroresPassword('Abcdef1'), ['largo']);
verificar('8 caracteres (frontera inferior)', erroresPassword('Abcdefg1'), []);
verificar('20 caracteres (frontera superior)', erroresPassword('Abcdefghijklmnopqrs1'), []);
verificar('21 caracteres (frontera superior + 1)', erroresPassword('Abcdefghijklmnopqrst1'), ['largo']);
// Contraseñas: otras particiones
verificar('Sin número', erroresPassword('Abcdefgh'), ['numero']);
verificar('Sin mayúscula', erroresPassword('abcdefg1'), ['mayuscula']);
verificar('Todo mal', erroresPassword('abc'), ['largo', 'numero', 'mayuscula']);
resumen();
