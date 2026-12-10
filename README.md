# Ejercicios de JavaScript para QA

Práctica de JavaScript orientada a testing, como paso previo a la automatización con Playwright.
Cada ejercicio trae funciones para completar y **tests que tienen que pasar**, igual que en un proyecto real de automatización.

## Cómo usarlos

1. Abrí esta carpeta en VS Code.
2. Abrí la terminal (`Ctrl + ñ`) y corré un ejercicio:
   ```bash
   node ejercicios/01-arrays-resultados.js
   ```
3. Al principio todos los tests van a dar ❌. Completá los `// TODO` hasta que todos den ✅.
4. **No modifiques los tests.** Si un test falla, el que tiene que cambiar es tu código (como en la vida real 😉).
5. Cuando un ejercicio quede todo en verde, hacé un commit:
   ```bash
   git add .
   git commit -m "Ejercicio 01: arrays con resultados de tests"
   git push
   ```

## Orden sugerido

| # | Ejercicio | Temas | Qué tiene de QA |
|---|-----------|-------|-----------------|
| 01 | Arrays: resultados de tests | filter, map, find, some, reduce | Analizar una corrida de regresión |
| 02 | Objetos: reporte de bug | destructuring, spread | Validar que un reporte esté completo |
| 03 | Funciones: validaciones | funciones, if, strings | Partición de equivalencia y valores frontera |
| 04 | Control: códigos HTTP | if/switch, loops | Interpretar respuestas de una API |
| 05 | Clases: Page Object | class, extends, super | El patrón que vas a usar en Playwright |
| 06 | try/catch: JSON roto | try/catch, throw | Manejar respuestas inválidas sin que el test explote |
| 07 | async/await: API simulada | Promise, async, await, Promise.all | **El más importante antes de Playwright** |
| 08 | fetch: API real | fetch, status, json | Tus primeros tests de API en código (como Postman) |
| 09 | Reto QA: tu validador | — | Ver abajo |

No hace falta hacer uno por día: algunos (como el 07) pueden llevarte más. Si te trabás, pedí una pista antes de ver una solución.

## 09 — Reto QA: probá tu propio validador de formularios

Este no es de código. Es de **pensar como QA** sobre el formulario que armaste en el curso (`contacto.html` del repo `querySelectorEventos`).

1. Abrí `contacto.html` en el navegador y probalo como si fuera de otro.
2. Escribí en un archivo `09-plan-de-pruebas.md` al menos **10 casos de prueba**, usando partición de equivalencia y valores frontera. Para cada uno: pasos, dato de entrada y resultado esperado.
3. Ejecutalos y anotá qué **bugs** encontraste. Pistas para empezar a buscar:
   - ¿Qué pasa si completás los campos solo con espacios?
   - ¿Acepta cualquier cosa en el campo email?
   - ¿Qué pasa si apretás "Enviar" varias veces seguidas?
   - ¿El formulario se limpia después de enviarse?
4. Guardá ese archivo: esos casos van a ser **tus primeros tests automatizados con Playwright**.
