# Guía de desarrollo — ui-kit (adaptación)

> Adaptación de la **[Guía de desarrollo para proyectos front](Guia_Desarrollo_Front.md) v0.4**.
> **No modifica la base:** la base es el camino de desarrollo y se sigue completa, con IA. Este
> documento solo dice, **paso por paso**, qué agrega o concreta ui-kit, y declara los desvíos (sección 4).
> Las referencias «G§n» apuntan a las secciones de la base. Si algo de aquí choca con la base, gana la base.
>
> **Estado: borrador para aprobación del equipo. Lo marcado como *Propuesto* no está implementado.**
> Responsables: por definir.

## 1. Datos del proyecto

`@eclass/ui-kit`: librería de componentes UI transversales de eClass, publicada en npm y
consumida por los fronts (v8, Campus Virtual). El mismo repo genera el sitio de documentación
(`src/documentation`, GitHub Pages) y el catálogo para agentes (`ai/`, viaja en el paquete).

| Tema | ui-kit |
|---|---|
| Framework | React 17.0.2 en desarrollo; `peerDependencies` de React `^16.8` a `^19` → solo APIs de React 16.8 y ES2019 |
| Lenguaje | TypeScript 4.9 `strict` (no subir a TS ≥ 5: los tipos de Chakra 1.8 fallan con TS2590) |
| UI | Chakra UI 1.8 + Emotion 11 + framer-motion 6 (los cuatro como `peerDependencies`, fuera del bundle) |
| Build | Vite 8 en modo librería (ES y UMD) + `tsc` para los `.d.ts` |
| Textos | Sin sistema de traducciones: los textos se reciben por props con un valor por defecto en español |
| Pruebas | Vitest 5 (jsdom) + Testing Library 12 + user-event 14 |
| Entorno | Node **24.22.0** (`.nvmrc`), npm **11.13.0** (`packageManager`); `npm ci` necesita SSH a gitlab.com por `@types/eclass__*` |
| Repositorio | GitHub (`eclass/ui-kit`): PR con squash a `main`, CI en GitHub Actions |

### Comandos

```bash
npm run dev       # Playground (src/Playground.tsx)
npm run docu      # sitio de documentación en local
npm run build     # librería en dist/

# Solo lo tocado
npx prettier --write <archivos>
npx eslint <archivos>
npx vitest run <archivos .test>
npm run ts-compile-check   # tsc de todo el proyecto (lo corre el pre-commit)
```

- No correr `npm run test` (suite completa con coverage) ni `vitest related` en local; la suite corre en el CI.
- Validar en un consumidor antes de publicar: `npm run build` + `npx yalc publish` (o `npx yalc push`) en ui-kit, y `npx yalc add @eclass/ui-kit` en v8 o Campus Virtual.
- Detalle: `.claude/rules/commands.md`.

## 2. Adaptaciones por paso

### Paso 1. Tomar la tarea

- **Concreta:** ramas `feat|fix|refactor|chore/<nombre>` desde `main` actualizado. En el repo también existen `feature/` y `bugfix/`; para lo nuevo se usan los prefijos de la base.
- **Concreta — la IA crea la rama:** en todo `feat`, `fix` u otro cambio, antes de editar el primer
  archivo, la IA crea la rama desde `main` actualizado, sin importar en qué rama esté la sesión:
  `git fetch origin && git switch -c <tipo>/<nombre> origin/main`. Si hay cambios sin commitear,
  pregunta antes de cambiar de rama.
- **Concreta:** Node 24.22.0 y npm 11.13.0 antes de cualquier comando.
- **Concreta:** la tarea dice **qué consumidor la necesita** (v8, Campus Virtual u otro) y enlaza el diseño (Figma o zeroheight).

### Paso 2. Abrir la IA

- **Concreta:** `claude` en la raíz de ui-kit. El contexto que carga: `.claude/CLAUDE.md` y `.claude/rules/*` (pruebas y documentación cargan solo al tocar sus carpetas). Se comprueba con `/memory`.
- **Concreta — skills de ui-kit:**

| Skill | Se usa en |
|---|---|
| `accesibilidad-teclado-lector` | Paso 7, al terminar código con JSX; y en la revisión |
| `react-best-practices`, `web-design-guidelines` | Paso 7, al escribir; y en la revisión |
| `playground` | Paso 8, para probar el componente en local |
| `revisar-desarrollo` (con `code-review`) | Paso 9 |
| `txt-commit`, `txt-mr` | Paso 10 |
| `eclass-core:diseno-de-apps` | **No se usa en ui-kit** (G§13.4): el kit es el diseño propio. Si el hook del plugin pide esa revisión, se cierra con `eclass-obligacion done diseno "ui-kit es el design system propio"` y se avisa al dev |
| `eclass-core:traducciones` | **No aplica**: ui-kit no tiene sistema de traducciones (sección 2, paso 7) |

### Paso 3. Contexto (sin editar)

- **Concreta:** el subagente `Explore` mapea lo que el componente usa (átomos, íconos, tema, `vars()`, utilidades de `src/services`) y quién lo usa **dentro** del kit (otros componentes, barrels, `src/index.ts`, página de documentación, ficha de `ai/`).
- **Concreta — consumidores:** si el cambio toca algo ya publicado, se pregunta o se busca cómo lo usan v8 y Campus Virtual (props que pasan, textos que sobrescriben, pruebas que dependen de un rol o `aria-label`).
- **Concreta:** leer la ficha del módulo (`docs/modules/<componente>.md`) y la ficha del catálogo (`ai/components/<familia>.md`), y el glosario de `.claude/rules/project-overview.md`.
- **Concreta (fix):** buscar en `git log` del componente, en los issues de GitHub y en `docs/known-errors.md` (*Propuesto*).

### Paso 4. Plan

- **Extiende el Impacto** con estas preguntas, además de las 12 de G§6:

| # | Pregunta | Dónde se responde |
|---|---|---|
| U1 | ¿Cambia la API pública: exports de `src/index.ts`, props, tipos o valores por defecto? Si rompe, es `BREAKING CHANGE` (major) y se confirma antes | `src/index.ts`, barrels, `XProps` |
| U2 | ¿Qué consumidores lo usan y qué verán al actualizar el paquete (v8, Campus Virtual)? ¿Cambia un rol, un nombre accesible o un texto por defecto del que dependan sus pruebas? | Búsqueda en los consumidores |
| U3 | ¿Funciona desde React 16.8 y ES2019 (sin `useId`, `toSorted`, `at`…)? | `.claude/rules/project-overview.md` |
| U4 | ¿Agrega una dependencia que entra al bundle de todos los consumidores? ¿Cuánto pesa? | `package.json`, `vite.config.ts` (`external`) |
| U5 | ¿Toca `src/theme` (colores, tipografía, estilos globales)? Afecta a todos los componentes | `src/theme` |
| U6 | ¿Hay página de documentación que agregar o actualizar? | `src/documentation` |
| U7 | ¿Hay fila del índice y ficha de `ai/` que agregar o actualizar? (`src/ai-catalog.test.ts` falla si falta) | `ai/README.md`, `ai/components/` |
| U8 | ¿Agrega estado global o efectos fuera del componente (`window`, listeners, `localStorage`)? | Diff |

- **Reemplaza la pregunta 7 de G§6 (textos):** ui-kit no traduce. Se responde: ¿hay textos visibles nuevos? ¿Se reciben por props con un valor por defecto en español para que el consumidor los traduzca?
- **Concreta el riesgo alto (G§7):** hooks, `useEffect`, listeners, `localStorage`/cookies, foco, modales y menús, anuncios dinámicos (`aria-live`, alertas), fechas, `src/theme`, exports de `src/index.ts`, props existentes, dependencias y build (`package.json`, `vite.config.ts`, `tsconfig*.json`).
- **Concreta los flujos sensibles:** el kit no tiene login ni pagos propios, pero sus componentes se usan en flujos sensibles de los consumidores (evaluaciones, formularios de perfil): lo que cambie de foco, teclado o validación se trata como riesgo alto.
- **Concreta:** en el plan solo se nombra qué ficha del módulo se tocará (`docs/modules/<componente>.md`); se escribe en el paso 9.
- **Concreta:** en una tarea grande, el seguimiento va en `odd/tasks/<feature>.md` (ignorado por git); al retomarla se lee primero.

### Paso 5. Decidir

- **Concreta:** en riesgo alto, y siempre que haya `BREAKING CHANGE`, el plan lo visa otra persona. Quién: por definir (sección 5).

### Paso 6. Pruebas primero

- **Concreta:** archivo junto al código (`X.test.tsx`), títulos en español; `describe`, `test`, `expect` y `vi` son globales.
- **Concreta:** `src/test/vitest-setup.ts` mockea `react-ripples` y `dompurify`, y `useMediaQuery` de Chakra devuelve siempre `[false]` (mobile). Para escritorio, re-mockearlo en el archivo (ver `ModalAlert.test.tsx`).
- **Concreta:** `css` y `keyframes` de Emotion devuelven `''`: no se validan estilos en pruebas; se miran en el Playground o en la documentación.
- **Concreta:** sin `renderHook` (RTL 12): un hook se prueba con un componente de prueba que lo use. Modales y portales de Chakra se envuelven en `ChakraProvider` (`renderWithChakra`).
- **Concreta:** el botón de cerrar de los modales de Chakra tiene nombre accesible `Close` (en inglés). Los nombres accesibles se verifican en el DOM renderizado antes de escribirlos en la prueba.
- **Concreta:** no usar `isolate: false` en Vitest: los `vi.mock` se filtran entre archivos.
- Detalle y ejemplos: `.claude/rules/testing/testing.md`.

### Paso 7. Implementar

- **Concreta — arquitectura:** diseño atómico (`src/atoms`, `src/molecules`, `src/organisms`), una carpeta por componente, barrel por nivel y export en `src/index.ts` (detalle en `.claude/rules/architecture.md`).
- **Concreta — código:** componentes funcionales en PascalCase con export nombrado (sin `export default` salvo en páginas de la documentación); props con interfaz `XProps` y valores por defecto en la desestructuración; JSDoc en español con `@example` en componentes. Todo en español.
- **Concreta — compatibilidad:** props nuevas siempre opcionales y con un valor por defecto que mantenga el comportamiento actual; sin estado global ni efectos fuera del componente.
- **Concreta — UI (G§13.3):** en ui-kit la base es Chakra y la fuente de verdad son sus tokens: `Box`/`Flex` + props/`sx`, colores con `vars('colors-...')` del tema, nunca hexadecimales sueltos si el color existe. Sin styled-components, `@emotion/styled`, scss ni css nuevos. Responsive: valor por breakpoint si son pocos atributos; `sx` con media query si son muchos; `useMediaQuery` solo cuando cambia la lógica.
- **Concreta — accesibilidad:** el código nuevo sale accesible (`.claude/rules/conventions.md`, «Accesibilidad al escribir componentes») y al terminar se pasa la skill `accesibilidad-teclado-lector`; los arreglos mecánicos se aplican informando cada uno.
- **Concreta — textos:** no hay traducciones; los textos visibles se reciben por props con un valor por defecto en español (`text?.seeMore.see ?? 'Ver más fechas en'`).
- **Concreta — HTML por props:** se sanitiza con `dompurify` antes de `html-react-parser`.
- **Concreta — en el mismo cambio:** pruebas, página de `src/documentation` y fila + ficha de `ai/` (`.claude/rules/ai-catalog.md` y `documentation/documentation.md`).
- **Concreta — legibilidad (G§9.6):** el archivo principal del componente orquesta; estilos, animaciones, utilidades y subcomponentes con entidad propia van a archivos junto a él (organismos grandes: `components/`, `utils/`, `types.d.ts`, como `organisms/CourseList`).
- **Concreta — no hacer:** editar `CHANGELOG.md`, la versión de `package.json`, `dist/` o `coverage/`; agregar estáticos al repo (van al CDN, `https://cdn.eclass.com/...`; los íconos son componentes SVG en `src/atoms/Icons`).

### Paso 8. Validar

- **Concreta:** formatear y revisar solo lo tocado, `npm run ts-compile-check` y las pruebas del alcance (comandos en la sección 1).
- **Concreta — «datos reales» en una librería (G§5.1, paso 8):** el componente se prueba en el Playground o en la documentación (escritorio y mobile) **y en al menos un consumidor real con yalc** (v8 o Campus Virtual), con los datos de esa pantalla. Las pruebas del kit no comprueban cómo lo usa el consumidor.
- **Concreta:** teclado y lector de pantalla se prueban a mano; lo que no se pudo probar queda como «Pendiente manual» en el PR.

### Paso 9. Revisar

- **Concreta:** `/revisar-desarrollo`. Clasifica el riesgo y arma la profundidad:

| Revisión | Bajo | Medio | Alto |
|---|---|---|---|
| Lint y tipos | ✓ | ✓ | ✓ |
| Convenciones (`.claude/rules/`) | ✓ | ✓ | ✓ |
| API pública y compatibilidad | si toca `src/index.ts` o props | ✓ | ✓ |
| Pruebas y documentación | — | ✓ | ✓ |
| Accesibilidad y UI (`web-design-guidelines` + `accesibilidad-teclado-lector`) | si hay JSX | si hay JSX | si hay JSX |
| Rendimiento (`react-best-practices`) | — | ✓ | ✓ |
| Posibles fallos (`code-review`) | — | nivel low | nivel high |

- **Extiende (*Propuesto*):** sumar a `revisar-desarrollo` la pasada de seguridad de front de G§9.3.
- **Cambia el momento de la ficha (G§5.1, pasos 4 y 7):** igual que en v8, la ficha se escribe al
  cerrar `/revisar-desarrollo`, después de la validación y de aplicar los hallazgos, para que el
  **Historial** registre lo que realmente quedó. La IA muestra el borrador y lo escribe cuando el
  dev lo aprueba.
- **Requisito para `main`:** el job `ficha-modulo` del CI falla en un PR desde `feat/`, `fix/`,
  `feature/` o `bugfix/` hacia `main` que cambia `src/` sin tocar `docs/modules/`.

### Paso 10. Commit, push y PR

- **Concreta — commits:** skill `txt-commit` (`type(scope): resumen`, scope = componente o dominio en minúsculas, ≤ 72 caracteres, español); commitlint (`config-conventional`) valida el formato.
- **Concreta — pre-commit:** commit normal, **sin `-n`**: husky corre `ts-compile-check` y lint-staged (`npm run lint`, que formatea todo `src`; revisar `git status` después de commitear).
- **Concreta — versionado:** semantic-release en `main` publica en npm (`feat` → minor; `fix`/`perf` → patch; `refactor`, `docs`, `test`, `chore` no publican). Un cambio incompatible lleva el pie `BREAKING CHANGE:` en el cuerpo (el `!` del título no basta con el preset por defecto). No se edita `CHANGELOG.md`.
- **Concreta — PR:** squash a `main`: **el título del PR queda como commit** y define la versión. Skill `txt-mr` con su plantilla (ui-kit no tiene plantilla en `.github/`).
- **Concreta — CI de GitHub Actions** (`.github/workflows/nodejs.yml`): `lint:check`, pruebas con coverage y `ficha-modulo` en cada PR; en `main`, build, release y deploy de la documentación.
- **Concreta — después de publicar:** se actualiza la versión en el consumidor que pidió el cambio (en su propio MR, siguiendo su adaptación).
- **Extiende la plantilla del PR (*Propuesto*):** secciones Impacto, Casos cubiertos y el checklist de la sección 3.1, como en la adaptación de v8.

## 3. Adaptaciones transversales

### 3.1 Definición de «terminado» (se suma a G§9.1)

- [ ] API pública compatible, o `BREAKING CHANGE` confirmado con el dev y explicado en el commit.
- [ ] Solo APIs de React 16.8 y ES2019.
- [ ] Página de `src/documentation` y fila + ficha de `ai/` actualizadas (`src/ai-catalog.test.ts` en verde).
- [ ] Probado en un consumidor con yalc.
- [ ] Textos visibles por props, con valor por defecto en español.
- [ ] Teclado y lector de pantalla probados, o «Pendiente manual» declarado en el PR.

### 3.2 Seguridad (se suma a G§9.3)

- HTML recibido por props siempre con `dompurify` antes de `html-react-parser`.
- Una dependencia nueva entra al bundle de todos los consumidores: se justifica, se revisa licencia, estado y peso.
- El kit no guarda tokens ni datos personales (`localStorage`, cookies): eso es del consumidor.

### 3.3 Documentación viva (G§11)

| Qué | Dónde en ui-kit |
|---|---|
| Reglas para la IA | `.claude/CLAUDE.md`, `.claude/rules/*` |
| Ficha de módulo | `docs/modules/<componente>.md` (o `<familia>.md` si agrupa varios). Obligatoria en toda feature o fix: se escribe al cerrar la revisión (Paso 9) y va en el mismo PR; el CI la exige para pasar a `main`. Suma a la plantilla de G§11.1: **API pública** (props clave y valores por defecto), **consumidores conocidos** y el **Historial** |
| Catálogo para agentes de los consumidores | `ai/README.md` y `ai/components/<familia>.md` (viaja en el paquete; distinto de la ficha de módulo, que es para quien mantiene el kit) |
| Documentación de uso | `src/documentation/pages/<Nivel>/<Componente>.tsx` |
| Errores conocidos (*Propuesto*) | `docs/known-errors.md` |
| Deuda técnica (*Propuesto*) | `docs/deuda-tecnica.md` |
| Decisiones (*Propuesto*) | `docs/adr/NNNN-titulo.md` |
| Seguimiento de tarea grande | `odd/tasks/<feature>.md` (ignorado por git) |

`docs/` no se publica en npm (`files` de `package.json` solo incluye `dist` y `ai`).

**Historial de la ficha (igual que en v8):** una entrada por cambio, la más nueva arriba:

```md
## Historial

- **AAAA-MM-DD — `feat(scope)` (rama `feat/<nombre>`, versión X.Y.Z si ya se publicó):** qué
  cambió para el consumidor, por qué, decisiones tomadas y qué quedó pendiente o fuera de alcance.
```

**Cuidados conocidos (semilla de `docs/known-errors.md`, *Propuesto*):**

- Los botones (`BtnPrimary`, `BtnSecondary`, `BtnTertiary`) no aceptan `aria-expanded` ni otros atributos ARIA fuera de `ariaLabel` (detectado en el piloto de v8; ver sección 5, pendiente 7).
- TS ≥ 5 hace fallar `tsc` con TS2590 por los tipos de Chakra 1.8.

### 3.4 Aprobadores (G§2)

- Nunca el autor. Riesgo bajo: una aprobación. Riesgo alto o `BREAKING CHANGE`: otra persona visa el plan y el PR lo aprueba quien conozca los consumidores afectados.
- Cambios a `.claude/` (reglas, skills, hooks, `settings.json`), a esta adaptación o al workflow: el responsable del proceso, leyendo los scripts.

### 3.5 Guardarraíles (G§14)

| Guardarraíl | Estado en ui-kit |
|---|---|
| Husky: `ts-compile-check` + lint-staged | Existe |
| commitlint | Existe |
| CI: `lint:check`, pruebas con coverage y `ficha-modulo` | Existe |
| Hook de accesibilidad al editar (`.claude/hooks/a11y-check.cjs`) | Existe |
| Hook anti-estáticos (`bloquear-estaticos.sh`, como en v8) | **Propuesto** |
| `deny` de lectura y edición de `.env*` en `.claude/settings.json` | **Propuesto**. Hay un `.env` local (ignorado por git) |
| Hook de lint al editar | **Propuesto** |
| Aprobación obligatoria de otra persona en GitHub (protección de `main`) | **Por verificar** |
| Chequeo de tipos en CI | `npm run build` corre `tsc` solo en `main`; en el PR lo cubre el pre-commit |

### 3.6 Primer día (G§16)

1. Node 24.22.0 con `nvm`, npm 11.13.0, acceso SSH a gitlab.com y `npm ci`.
2. `.env` desde el equipo, nunca por el chat.
3. `npm run dev` (Playground) y `npm run docu`.
4. Leer la base, esta adaptación, `.claude/CLAUDE.md` y `.claude/rules/`.
5. `claude` en la raíz y `/memory`: deben verse las reglas y las skills.
6. Pregunta de prueba: «¿qué hay que tocar para agregar un átomo nuevo?» → debe responder con la carpeta, el barrel, `src/index.ts`, la página de documentación y la ficha de `ai/` sin explorar todo el código.
7. Primera tarea: un fix chico acompañado, probado en un consumidor con yalc.

## 4. Desvíos registrados (G§15.3)

| # | Regla de la base | Qué hace ui-kit | Motivo | Compensación | Aprobó | Se revisa el |
|---|---|---|---|---|---|---|
| D1 | G§9.1 y G§6 (pregunta 7): textos por el sistema de traducciones del proyecto | No hay sistema de traducciones; los textos van por props con valor por defecto en español | Es una librería: traduce el consumidor | El consumidor pasa los textos traducidos; el plan responde la pregunta 7 como dice el paso 4 | **Pendiente de aprobación** | Por definir |

## 5. Decisiones

**Tomadas**

1. **Uso de IA obligatorio** en todo el flujo (base, sección 12).
2. **La base no se modifica desde ui-kit:** todo lo propio va en esta adaptación o como desvío registrado.
3. **`diseno-de-apps` no se usa en ui-kit** (G§13.4): el kit es el diseño propio.
4. En ui-kit la base de UI es Chakra con los tokens del tema (G§13.3).

**Pendientes**

1. ¿Se aprueba el desvío D1?
2. ¿Quién es responsable del proceso y aprueba cambios a `.claude/`, a la base y a las adaptaciones?
3. ¿El visado del plan en riesgo alto (y en `BREAKING CHANGE`) es obligatorio?
4. ¿Se activa en GitHub la protección de `main` con aprobación obligatoria?
5. ¿Se agrega una plantilla de PR en `.github/pull_request_template.md` con Impacto, Casos y checklist?
6. ¿Pruebas e2e o visuales (G§21, pendiente 8)? En una librería podrían ser pruebas visuales de la documentación.
7. **Propuesta recibida de v8:** aceptar `aria-expanded` (y atributos ARIA en general) en `BtnPrimary`, `BtnSecondary` y `BtnTertiary`.
8. ¿Dónde vive la base? Sin decidir; ui-kit declara usar la v0.4 (G§21).

## 6. Referencias propias de ui-kit

- [Sistema de diseño en zeroheight](https://zeroheight.com/15698077d/p/48fae4-eclass-sistema-de-diseo).
- [Chakra UI v1](https://v1.chakra-ui.com/docs/styled-system/features/style-props): props de estilo, `sx` y tokens del tema.
- Catálogo para agentes: `ai/README.md`.
- Las demás referencias (Claude Code, Conventional Commits, WCAG, OWASP, MADR) están en G§20.
