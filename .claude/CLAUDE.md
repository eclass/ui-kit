# CLAUDE.md — ui-kit (librería de componentes eClass)

Librería `@eclass/ui-kit` en React + TypeScript + Chakra UI 1.8, publicada en npm y consumida
por los fronts de eClass (por ejemplo v8, en React 16.14). Incluye un sitio de documentación
en `src/documentation`. Todo en español: código comentado, JSDoc, títulos de pruebas y commits.
El detalle del proyecto está en `.claude/rules/` (algunas reglas se cargan solo al tocar ciertas
carpetas).

Antes de cualquier comando: Node 24.22.0 (`.nvmrc`) y npm 11.13.0. Ver `.claude/rules/commands.md`.

## 1. Piensa antes de codificar

**No asumas. No ocultes la confusión. Expón las compensaciones.**

- Declara tus suposiciones. Si tienes dudas, pregunta.
- Si hay varias interpretaciones, preséntalas; no elijas en silencio.
- Si existe un enfoque más simple, dilo.
- Lo que hoy se ve en el componente es la especificación: no "alinees" un componente con otro sin confirmar.

## 2. Simplicidad primero

**El código mínimo que resuelve el problema. Nada especulativo.**

- Sin características ni "flexibilidad" que no se pidieron.
- Sin abstracciones para código de un solo uso.
- Sin manejo de errores para escenarios imposibles.
- Pregúntate: "¿un ingeniero senior diría que esto está sobre-complicado?". Si es sí, simplifica.

## 3. Cambios quirúrgicos

**Toca solo lo que debes. Limpia solo tu propio desorden.**

- No "mejores" código, comentarios ni formato vecinos; respeta el estilo existente.
- No refactorices lo que no está roto. Si ves código muerto ajeno, menciónalo, no lo borres.
- Elimina solo los imports/variables/funciones que TUS cambios dejaron sin uso.
- Cada línea cambiada debe rastrearse a la solicitud del usuario.
- No cambies la API pública (exports de `src/index.ts`, props existentes) sin avisar: los
  consumidores se rompen. Ver `.claude/rules/conventions.md`.
- Mejoras grandes: de a una funcionalidad, sin commitear, para que el usuario revise cada paso.
- Nunca hagas squash ni amend de tus cambios sobre commits existentes del usuario.

## 4. Ejecución dirigida por objetivos

**Define criterios de éxito. Itera hasta verificar.**

- "Agregar validación" → escribir pruebas para entradas inválidas y hacerlas pasar.
- "Arreglar el bug" → escribir una prueba que lo reproduzca y hacerla pasar.
- "Refactorizar X" → las pruebas pasan antes y después.
- Para tareas de varios pasos, declara un plan breve: `1. [Paso] → verificar: [comprobación]`.

## 5. Auto-mejora continua

Cuando el usuario corrija un enfoque, un error o una suposición:
- Antes de cerrar el tema, pregunta: "¿Agrego esto a CLAUDE.md para no repetir el error?".
- Si acepta, agrega la regla en "Reglas añadidas" (o en el archivo de `.claude/rules/` que
  corresponda si es de una carpeta o tema).
- Si una regla quedó obsoleta, elimínala en vez de acumular.

## 6. Flujo de trabajo

El camino de desarrollo es la guía base `docs/Guia_Desarrollo_Front.md` (no se modifica desde
este repo) y su adaptación `docs/Guia_Desarrollo_ui-kit.md` (lo propio de ui-kit, paso por paso).

Antes de editar el primer archivo de un `feat`, `fix` u otro cambio, crear la rama desde `main`
actualizado, sin importar en qué rama esté la sesión:
`git fetch origin && git switch -c <tipo>/<nombre> origin/main`. Si hay cambios sin commitear,
preguntar antes de cambiar de rama.

Clasifica cada pedido antes de editar:

- **Tarea chica** (se entiende completa y se podría retomar solo mirando el diff): implementar
  directo, pero igual validar, revisar y documentar (pasos 5 y 6).
- **Tarea grande** (varias partes, decisiones abiertas o no se podría retomar desde el diff) y
  **todo fix**: seguir el flujo de abajo.
- Al retomar una tarea grande, leer primero su `odd/tasks/<feature>.md`.

### Flujo de feature y fix

1. **Contexto (sin editar)**: mapear en un subagente `Explore` lo que el componente usa (átomos,
   íconos, tema, `vars()`) y quién lo usa (otros componentes, barrels, `src/index.ts`,
   documentación, `ai/`). Leer su ficha en `docs/modules/` si existe. Si toca algo publicado,
   revisar cómo lo usan v8 y Campus Virtual. Devolver un resumen corto, no los archivos.
   - Fix: además, buscar si ya ocurrió (historial de git del componente, issues de GitHub).
2. **Plan** (modo plan): causa o enfoque, archivos a tocar, sección **Impacto** (las 12 preguntas
   de la guía base §6 más U1 a U8 de la adaptación: API pública, consumidores, React 16.8/ES2019,
   bundle, tema, documentación, `ai/`) y **lista de casos** en lenguaje normal (props ausentes,
   textos vacíos o largos, callbacks, foco y teclado, mobile). Nombra la **ficha del módulo** que
   se creará o actualizará en el paso 6 (`docs/modules/<componente>.md`).
   El usuario aprueba antes de escribir nada. En tareas grandes, crear `odd/tasks/<feature>.md`
   (ignorado por git) con objetivo, alcance, checklist, criterios de aceptación y progreso.
3. **Pruebas primero (rojo)**: escribir las pruebas de la lista de casos y correrlas; deben
   fallar por la razón correcta (no por un import o un mock roto). Detenerse para que el
   usuario las revise.
   - Obligatorio en fixes (la prueba reproduce el error) y en lógica de riesgo alto (hooks,
     efectos, foco, modales y menús, fechas, `src/theme`, API pública).
   - Opcional en estilos y textos: se validan mirando el Playground o la documentación.
4. **Implementar (verde)**: el código mínimo para que pasen, sin modificar las pruebas. Si una
   prueba parece mal planteada, avisar al usuario en vez de cambiarla. De a un paso,
   deteniéndose para que el usuario revise. **Todo componente o funcionalidad nueva** lleva en el
   mismo cambio sus pruebas, su página en `src/documentation` y su ficha en `ai/` (ver
   `.claude/rules/ai-catalog.md`).
5. **Validar**: el usuario prueba en el Playground o la documentación (escritorio y mobile) y en
   un consumidor con yalc, y luego corre `/revisar-desarrollo`, que ajusta la profundidad de la
   revisión según el riesgo.
6. **Documentar** (cierre de `/revisar-desarrollo`, después de aplicar los hallazgos): crear o
   actualizar la ficha del módulo con su entrada del **Historial** (plantilla en
   `docs/Guia_Desarrollo_ui-kit.md` §3.3), mostrarla al usuario y escribirla cuando la apruebe. Es
   requisito para pasar a `main`: el job `ficha-modulo` del CI falla en un PR `feat/`, `fix/`,
   `feature/` o `bugfix/` que cambia `src/` sin tocar `docs/modules/`.

## 7. Reglas añadidas

- Pedir "juntar los commits" significa solo hacer squash de los commits del usuario; los cambios
  propios quedan aparte para revisión.
- Accesibilidad: el código nuevo sigue `.claude/rules/conventions.md` ("Accesibilidad al escribir
  componentes"). En una revisión, los arreglos mecánicos de `accesibilidad-teclado-lector` se
  aplican sin preguntar (informando cada cambio, sin commitear); el resto espera al usuario.
- El CI es GitHub Actions (`.github/workflows/nodejs.yml`); no existe `.gitlab-ci.yml`. GitLab
  solo se usa para instalar por SSH los paquetes de tipos privados `@types/eclass__*`.
