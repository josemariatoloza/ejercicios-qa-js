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
  //Estamos limpiando el email por si tiene espacios delante y al final de la cadena de texto
  const emailSinEspacios = email.trim();

  // Acá decimos que si el mail recibido está vacío entonces que me devuelva un false. ANOTACIÖN: no se puede hacer .trim() sobre algo que no existe
  if(!emailSinEspacios) return false;           
  
  // Creamos una variable donde se almacene el resultado de aplicar la función split al email recibido, y que me cree un array con los valores que hay en el email
  const prueba = emailSinEspacios.split('@');      

  // Un email válido tiene exactamente un @, entonces al separarlo quedan exactamente 2 partes: lo de antes y lo de después del @. Si quedan 1 (sin @) o 3 o más (varios @), no es válido.
  if (prueba.length !== 2) return false;           
  
  // Finalmente retornamos true o false (valor que nos da includes()) si el elemento del array que armamos con split en la posición 1 contiene o no un punto.  
  return prueba[1].includes('.');                
}

// 2) Una contraseña es válida si:
//    - tiene entre 8 y 20 caracteres (ambos incluidos)
//    - tiene al menos un número
//    - tiene al menos una letra mayúscula
//    Devolvé un array con los errores encontrados, usando EXACTAMENTE estos textos:
//    'largo', 'numero', 'mayuscula'. Si es válida, devolvé [].
//    Pista: /[0-9]/.test(texto) y /[A-Z]/.test(texto) devuelven true o false.
function erroresPassword(password) {
  const errores = [];
  if((password.length < 8 || password.length > 20)){
    errores.push('largo');
  } 
  
  if(!/[0-9]/.test(password)){
    errores.push('numero');
  }
    
  if (!/[A-Z]/.test(password)){
    errores.push('mayuscula');
  }
  
  return errores;
}

// ---------- Tests ----------
// Emails
verificar('Email correcto', emailValido('jose@mail.com'), true);
verificar('Email vacío', emailValido(''), false);
verificar('Email solo espacios', emailValido('   '), false);
verificar('Email sin @', emailValido('josemail.com'), false);
verificar('Email con dos @', emailValido('jose@@mail.com'), false);
verificar('Email sin punto después del @', emailValido('jose@mail'), false);
verificar('Email con @ al final del dominio', emailValido('jose@mail.com@hack'), false); //Agregado por mí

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
