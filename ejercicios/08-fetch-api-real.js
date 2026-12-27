// 08 — fetch contra una API real: tus primeros tests de API en código
// Temas: fetch, async/await, response.status, response.ok, response.json()
// Cómo correrlo: node ejercicios/08-fetch-api-real.js
// Necesitás internet y Node 18 o más nuevo (revisalo con: node -v)
//
// Usamos JSONPlaceholder, una API pública y gratuita hecha para practicar.
// Es lo mismo que hacías con Postman, pero ahora escrito en código.

const { verificar, resumen } = require('../verificar');

const BASE = 'https://jsonplaceholder.typicode.com';

// 1) Hacé GET a BASE + '/users/' + id y devolvé el status (número).
//    Pista: const respuesta = await fetch(url); respuesta.status
async function statusUsuario(id) {
  const respuesta = await fetch(`${BASE}/users/${id}`);
  return respuesta.status;   

}

// 2) Hacé GET a BASE + '/users/1', convertí el body con await respuesta.json()
//    y devolvé un objeto con: { nombre, emailTieneArroba }
//    donde nombre es data.name y emailTieneArroba es true/false según data.email incluya '@'.
async function datosUsuario1() {
  const respuesta = await fetch(`${BASE}/users/1`);
  if(!respuesta.ok) return null; 
  const data = await respuesta.json();
  return {
    nombre: data.name,
    emailTieneArroba: data.email.includes('@')
  };
  
}

// 3) Hacé GET a BASE + '/users' y devolvé cuántos usuarios vinieron (largo del array).
async function cantidadUsuarios() {
  const respuesta = await fetch(`${BASE}/users`);
  if(!respuesta.ok) return null; 
  const data = await respuesta.json();
  return data.length;
}

// 4) Hacé POST a BASE + '/posts' enviando un JSON y devolvé el status.
//    Así se hace un POST con fetch:
//    await fetch(url, {
//      method: 'POST',
//      headers: { 'Content-Type': 'application/json' },
//      body: JSON.stringify({ title: 'Hola', body: 'Prueba', userId: 1 }),
//    });
async function crearPost() {
  const respuesta = await fetch(`${BASE}/posts`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Hola', body: 'Prueba', userId: 1})
    }
  );
  return respuesta.status;
}

// ---------- Tests ----------
async function correrTests() {
  try {
    verificar('GET /users/1 responde 200', await statusUsuario(1), 200);
    verificar('GET /users/999 responde 404', await statusUsuario(999), 404);
    verificar('Datos del usuario 1', await datosUsuario1(), { nombre: 'Leanne Graham', emailTieneArroba: true });
    verificar('Vienen 10 usuarios', await cantidadUsuarios(), 10);
    verificar('POST /posts responde 201 (Created)', await crearPost(), 201);
  } catch (error) {
    console.log('💥 Algo explotó (¿tenés internet?):', error.message);
  }
  resumen();
}

correrTests();
