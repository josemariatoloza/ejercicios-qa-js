// 10 — Escalera de async/await: de lo más básico a lo más completo
// Cómo correrlo: node ejercicios/10-async-escalera.js
//
// Hacelos EN ORDEN. Cada nivel suma UNA sola idea nueva.
// Si un nivel te cuesta, no pases al siguiente: volvé a leer el ejemplo de ese nivel.

const { verificar, resumen } = require('../verificar');

// ---- Funciones "lentas" que simulan una API. NO las modifiques. ----
function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
function pedirPrecio() {
  return new Promise(resolve => setTimeout(() => resolve(1500), 200));
}
function pedirUsuario() {
  return new Promise(resolve => setTimeout(() => resolve({ id: 7, nombre: 'Ana' }), 200));
}
function pedirPedidos(idUsuario) {
  const pedidos = { 7: ['Mouse', 'Teclado', 'Monitor'] };
  return new Promise(resolve => setTimeout(() => resolve(pedidos[idUsuario] || []), 200));
}
function pedirStock(producto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (producto === 'agotado') reject(new Error('Sin stock'));
      else resolve(10);
    }, 200);
  });
}
function precioDe(producto) {
  const precios = { mouse: 100, teclado: 250, monitor: 900 };
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (precios[producto] === undefined) reject(new Error(`No existe: ${producto}`));
      else resolve(precios[producto]);
    }, 200);
  });
}
// --------------------------------------------------------------------

// NIVEL 1 — Esperar algo y devolver un valor fijo
// Ejemplo:  async function f() { await esperar(100); return 'listo'; }
// Tarea: esperá 100 ms con esperar(100) y después devolvé 'hola'.
async function decirHola() {
  await esperar(100);
  return 'hola';
}

// NIVEL 2 — Esperar algo y USAR lo que llega
// Ejemplo:  const valor = await algoLento();  →  ahora 'valor' es el dato real
// Tarea: pedí el precio con pedirPrecio() y devolvelo con IVA (multiplicado por 1.21).
async function precioConIva() {
  const precio = await pedirPrecio();
  return precio * 1.21;
}

// NIVEL 3 — Dos esperas en SECUENCIA (la segunda necesita el dato de la primera)
// Tarea: pedí el usuario con pedirUsuario(), y con SU id pedí sus pedidos con pedirPedidos(id).
//        Devolvé cuántos pedidos tiene (el largo del array).
async function cantidadDePedidos() {
  const usuario = await pedirUsuario();
  const pedidos = await pedirPedidos(usuario.id);
  return pedidos.length;
}

// NIVEL 4 — Una espera que puede FALLAR (try/catch)
// Tarea: pedí el stock con pedirStock(producto).
//        Si responde, devolvé true. Si se rechaza, devolvé false.
async function hayStock(producto) {
  

  try {
    await pedirStock(producto);
    return true;
  } catch (error) {
    return false;
  }
}

// NIVEL 5 — Muchas esperas en PARALELO (Promise.all + map)
// Tarea: recibís un array de productos. Pedí el precio de todos a la vez con precioDe
//        y devolvé el array de precios, en el mismo orden.
async function preciosDe(productos) {
  const elementos = productos.map( elemento => precioDe(elemento))
  const precios = await Promise.all(elementos);
  return precios;
}

// NIVEL 6 — Todo junto: total de un carrito
// Tarea: recibís items como [{ producto: 'mouse', cantidad: 2 }, ...].
//   1. Pedí el precio de TODOS los productos en paralelo.
//   2. Calculá el total: suma de (precio × cantidad) de cada item.
//   3. Si algún producto no existe (precioDe se rechaza), devolvé 'error en el carrito'.
// Pista: después del Promise.all, los precios quedan en el mismo orden que los items.
async function totalCarrito(items) {
  try {
    const promesas = items.map(item => precioDe(item.producto));
    const precios = await Promise.all(promesas);

    const total = items.reduce((acc, item, i) => {
      return acc + precios[i] * item.cantidad;
    }, 0);

    return total;

  } catch (error) {
    return 'error en el carrito';
  }
}

// ---------- Tests ----------
async function correrTests() {
  verificar('N1: decir hola', await decirHola(), 'hola');
  verificar('N2: precio con IVA', await precioConIva(), 1815);
  verificar('N3: cantidad de pedidos', await cantidadDePedidos(), 3);
  verificar('N4: hay stock', await hayStock('mouse'), true);
  verificar('N4: no hay stock', await hayStock('agotado'), false);
  verificar('N5: precios en paralelo', await preciosDe(['mouse', 'monitor', 'teclado']), [100, 900, 250]);
  verificar('N5: lista vacía', await preciosDe([]), []);
  verificar('N6: total del carrito',
    await totalCarrito([{ producto: 'mouse', cantidad: 2 }, { producto: 'monitor', cantidad: 1 }]), 1100);
  verificar('N6: carrito con producto inexistente',
    await totalCarrito([{ producto: 'mouse', cantidad: 1 }, { producto: 'parlante', cantidad: 1 }]), 'error en el carrito');
  resumen();
}

correrTests();
