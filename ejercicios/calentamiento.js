function pedirCafe() {
  return new Promise(resolve => {
    setTimeout(() => resolve({ status: 200, body: { bebida: 'café', azucar: 2 } }), 1000);
  });
}

async function desayunar() {
  console.log('Pido el café...');
  const respuesta = await pedirCafe();
  console.log('Llegó:', respuesta);
  console.log('Status:', respuesta.status);
  console.log('Bebida:', respuesta.body.bebida);
}

desayunar();