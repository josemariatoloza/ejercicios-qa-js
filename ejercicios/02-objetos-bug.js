// 02 — Objetos, destructuring y spread: un reporte de bug
// Temas: objetos, destructuring, spread operator, template strings
// Cómo correrlo: node ejercicios/02-objetos-bug.js

const { verificar, resumen } = require('../verificar');

const bug = {
  id: 'BUG-101',
  titulo: 'El botón Guardar no responde',
  severidad: 'alta',
  estado: 'abierto',
  pasos: ['Ir a Tickets', 'Crear ticket', 'Hacer clic en Guardar'],
};

// 1) Usando DESTRUCTURING, devolvé un texto con este formato exacto:
//    "[BUG-101] El botón Guardar no responde (alta)"
function resumenBug(reporte) {
  const { id, titulo, severidad} = reporte;
  return `[${id}] ${titulo} (${severidad})`;
   
}

// 2) Devolvé un objeto NUEVO, igual al recibido pero con el estado cambiado.
//    Importante: NO modifiques el original. Pista: { ...reporte, estado: ... }
function cambiarEstado(reporte, nuevoEstado) {
  
  const cambioEstado = {...reporte, estado: nuevoEstado};
  return cambioEstado;
  
}

// 3) Un reporte válido necesita: id, titulo, severidad y pasos (con al menos 1 paso).
//    Devolvé un array con los nombres de los campos que FALTAN o están vacíos.
//    Si está todo bien, devolvé [].
function camposFaltantes(reporte) {
    // const {id, titulo, severidad, pasos} = reporte;
    // const faltantes = [];
    // if(!id){
    //     faltantes.push('id');
    // }
    // if (!titulo) {
    //     faltantes.push('titulo');
    // }
    // if (!severidad) {
    //     faltantes.push('severidad');
    // }
    // if (!pasos || pasos.length === 0) {
    //     faltantes.push('pasos');
    // }

    // return faltantes;

    // Manera más limpia de hacer usando forEach
    const { pasos } = reporte; 
    const faltantes = [], 
          campos = ['id', 'titulo', 'severidad'];
    campos.forEach( campo => {
      if(!reporte[campo]){
        faltantes.push(campo);
      }
    })
    if(!pasos || pasos.length === 0){
      faltantes.push('pasos');
    }

    return faltantes;

}

// ---------- Tests ----------
verificar('Resumen del bug', resumenBug(bug), '[BUG-101] El botón Guardar no responde (alta)');

const bugCerrado = cambiarEstado(bug, 'cerrado');
verificar('El nuevo objeto quedó cerrado', bugCerrado?.estado, 'cerrado');
verificar('El original sigue abierto (no se modificó)', bug.estado, 'abierto');
verificar('El nuevo conserva el id', bugCerrado?.id, 'BUG-101');

verificar('Bug completo: no falta nada', camposFaltantes(bug), []);
verificar('Bug sin título ni pasos',
  camposFaltantes({ id: 'BUG-102', titulo: '', severidad: 'baja', pasos: [] }),
  ['titulo', 'pasos']);
verificar('Bug sin severidad', camposFaltantes({ id: 'BUG-103', titulo: 'X', pasos: ['a'] }), ['severidad']);
resumen();
