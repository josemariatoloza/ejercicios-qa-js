// 05 — Clases y herencia: tu primer "Page Object"
// Temas: class, constructor, this, métodos, extends, super
// Cómo correrlo: node ejercicios/05-clases-page-object.js
//
// En Playwright vas a escribir clases así: una clase por pantalla, con un método
// por cada acción que hace el usuario. Acá la "pantalla" es simulada (no hay navegador),
// pero la idea es exactamente la misma.

const { verificar, resumen } = require('../verificar');

// ---- Esto simula la aplicación. NO lo modifiques. ----
class AppSimulada {
  constructor() {
    this.campos = { usuario: '', password: '' };
    this.mensaje = '';
  }
  escribir(campo, texto) { this.campos[campo] = texto; }
  clickIngresar() {
    const { usuario, password } = this.campos;
    if (usuario === '' || password === '') this.mensaje = 'Completá todos los campos';
    else if (usuario === 'admin' && password === 'Secreta123') this.mensaje = 'Bienvenido, admin';
    else this.mensaje = 'Usuario o contraseña incorrectos';
  }
}
// -------------------------------------------------------

// 1) Creá la clase LoginPage:
//    - constructor(app): guarda la app en this.app
//    - completarUsuario(texto): llama a this.app.escribir('usuario', texto)
//    - completarPassword(texto): llama a this.app.escribir('password', texto)
//    - ingresar(): llama a this.app.clickIngresar()
//    - obtenerMensaje(): devuelve this.app.mensaje
//    - login(usuario, password): hace los 3 pasos juntos (completa ambos campos e ingresa)
class LoginPage {
  constructor(app) {
    this.app = app;
  }

  completarUsuario(texto){
    this.app.escribir('usuario', texto);
  }

  completarPassword(texto){
    this.app.escribir('password', texto);
  }

  ingresar(){
    this.app.clickIngresar();
  }

  obtenerMensaje(){
    return this.app.mensaje;
  }

  login(usuario, password){
    this.completarUsuario(usuario);
    this.completarPassword(password);
    this.ingresar();
  }
}

// 2) Creá la clase LoginAdminPage que HEREDE de LoginPage (extends)
//    y agregue el método loginComoAdmin(), que llama a this.login('admin', 'Secreta123').
class LoginAdminPage extends LoginPage {
  loginComoAdmin(){
    this.login('admin', 'Secreta123');
  }
}

// ---------- Tests ----------
// Acá cada test va dentro de una flechita () => { ... }.
// Así, si una clase todavía no tiene el método, ese test falla pero los demás siguen corriendo.
verificar('Login correcto', () => {
  const pagina = new LoginPage(new AppSimulada());
  pagina.login('admin', 'Secreta123');
  return pagina.obtenerMensaje();
}, 'Bienvenido, admin');

verificar('Password incorrecta', () => {
  const pagina = new LoginPage(new AppSimulada());
  pagina.login('admin', 'otra');
  return pagina.obtenerMensaje();
}, 'Usuario o contraseña incorrectos');

verificar('Password vacía', () => {
  const pagina = new LoginPage(new AppSimulada());
  pagina.completarUsuario('admin');
  pagina.ingresar();
  return pagina.obtenerMensaje();
}, 'Completá todos los campos');

verificar('Login de admin con herencia', () => {
  const pagina = new LoginAdminPage(new AppSimulada());
  pagina.loginComoAdmin();
  return pagina.obtenerMensaje();
}, 'Bienvenido, admin');
resumen();
