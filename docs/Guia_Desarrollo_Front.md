# Guía de desarrollo para proyectos front

Es la **columna vertebral y el único camino de desarrollo front** de eClass: todo feature, fix o
refactor de cualquier proyecto front sigue estos pasos, igual para cualquier desarrollador.

**Se usa siempre con IA (Claude Code).** El flujo está diseñado para que la IA analice, proponga,
escriba pruebas y código aprobados y revise, y para que una persona decida, pruebe y entregue.
No existe una versión «sin IA» de esta guía (sección 12).

**No depende de un proyecto ni de un framework y no se modifica desde un proyecto.** Si un
proyecto necesita agregar una regla o desviarse en algún paso, lo hace en una *adaptación de
proyecto* (sección 15), sin tocar esta base.

> **Estado: borrador para aprobación del equipo. Versión 0.4** (cambios respecto de la 0.3 en la
> sección 22). Nada de lo que propone está implementado en ningún repo todavía.

[[_TOC_]]

## 0. Cómo se usa esta guía

```
Guía base de front  (este documento: el camino de desarrollo, obligatorio para todos)
        └── Adaptación de proyecto  (v8, ui-kit, Campus Virtual front…: reglas añadidas por paso,
                                      datos del proyecto y desvíos registrados)
```

Reglas:

1. **La base manda y no se modifica desde un proyecto.** Ningún proyecto copia la base para editarla ni la reescribe. La base cambia solo por un MR a la base, aprobado por el responsable del proceso.
2. **La adaptación solo puede extender, concretar o desviar** (sección 15.1). Nunca eliminar un paso, relajar la definición de «terminado» ni dejar de cumplir algo **Obligatorio** sin un desvío registrado.
3. **La adaptación sigue el orden de los pasos** (sección 15.2): para cada paso dice qué agrega o concreta el proyecto.
4. Cada adaptación declara **qué versión de la base** usa.
5. **Obligatorio** y **Recomendado** marcan lo que no se puede omitir y lo que conviene.
6. Si una regla de una adaptación le sirve a más de un proyecto, **se propone a la base** (sección 15.4); no queda solo en un proyecto.
7. **El uso de IA es obligatorio** en todo el flujo (sección 12).

## 1. Principios

1. **Pensar antes de codificar.** Declarar suposiciones; si hay varias interpretaciones, presentarlas.
   Lo que hoy se ve en pantalla es la especificación: no «alinear» una pantalla con otra sin confirmar.
2. **Simplicidad.** El código mínimo que resuelve el problema. Nada especulativo, sin abstracciones de un solo uso.
3. **Cambios quirúrgicos.** Tocar solo lo pedido. El código muerto ajeno se menciona, no se borra.
4. **Objetivos verificables.** Un fix empieza con una prueba que reproduce el error; una feature, con casos de aceptación.
5. **Aprender de los errores.** Cada error de implementación que otro podría repetir se registra (sección 11).
6. **Un cambio, un alcance.** Si aparece algo fuera del plan (otra pantalla afectada, deuda, bug vecino), se detiene, se anota y se consulta; no se arregla de paso.
7. **Secretos y datos reales fuera del repo y del chat.** No se leen ni se pegan credenciales, tokens ni datos de usuarios.
8. **Usar lo que ya existe.** Antes de crear, buscar en el design system, en las librerías compartidas y en el propio proyecto.

## 2. Roles

En esta guía, «el asistente» es la IA (Claude Code).

| Rol | Responsabilidad |
|---|---|
| **Dev** | Dueño de la tarea: define el alcance, aprueba el plan, prueba, hace el push y abre el MR. Decide; no delega la decisión en la IA. |
| **Asistente (IA)** | Participa en todo cambio: analiza, propone el plan, escribe pruebas y código aprobados, revisa y prepara textos. **No hace push, merge ni `--amend`/squash** sobre commits del dev. |
| **Revisor** | Otra persona, nunca el autor. Aprueba el MR; en riesgo alto, también visó el plan. Puede rechazar un MR sin la evidencia de la sección 12.1. |
| **Responsable del proceso** | Mantiene la base y aprueba las adaptaciones y los desvíos; aprueba cambios a reglas, skills, hooks y permisos. |

## 3. Tipos de tarea

| Tipo | Es | Punto de partida | Prueba obligatoria |
|---|---|---|---|
| **Feature** | Funcionalidad, pantalla o componente nuevo | Objetivo y criterio de aceptación | Según riesgo |
| **Fix** | Corrige algo que ya existía (bug, error de monitoreo, regresión) | Problema reproducible | **Siempre**: una prueba que reproduce el error |
| **Refactor** | Cambia la estructura sin cambiar el comportamiento | Qué mejora y cómo se sabe que no cambió nada | Las pruebas pasan antes y después |
| **Chore** | Dependencias, configuración, documentación | El motivo | No aplica; se valida con el build y el CI |

**Tarea chica:** se entiende completa y se retoma con solo mirar el diff. Puede ir directo a
implementar, pero igual cumple los pasos 8 a 10. **Todo fix y toda tarea grande** siguen el flujo completo.

## 4. Antes de empezar: Definition of Ready

La tarea se toma cuando tiene:

- [ ] Objetivo claro y criterio de aceptación (feature) o pasos para reproducir y comportamiento esperado (fix).
- [ ] Diseño o referencia visual si hay interfaz (enlace; no se adjuntan archivos al repo).
- [ ] Contrato con el back definido si hay datos nuevos.
- [ ] Entorno donde ocurre (en un fix) y enlace al error de monitoreo si existe.
- [ ] Un issue o ticket que la identifique.

## 5. Flujo único de 10 pasos

Mismos pasos para feature, fix y refactor. **Todos se hacen con IA** (sección 12). Nada se edita antes de aprobar el plan (paso 5). Cada proyecto puede agregar reglas a un paso en su adaptación (sección 15.2), pero no omitirlo.

| # | Paso | Quién | Salida |
|---|---|---|---|
| 1 | Tomar la tarea | Dev | Issue claro; rama desde la rama principal actualizada |
| 2 | Abrir la IA en la raíz del proyecto y describir la tarea | Dev | Sesión con el contexto del proyecto cargado (obligatorio, sección 12) |
| 3 | Contexto (sin editar) | Asistente | Qué usa la zona y quién la usa; en fix, si ya ocurrió |
| 4 | Plan | Asistente | Causa o enfoque, archivos, **Impacto**, lista de casos, riesgo, ficha propuesta |
| 5 | Decidir | Dev (+ otra persona si el riesgo es alto) | Plan y ficha aprobados |
| 6 | Pruebas primero (rojo) | Asistente y dev | Pruebas que fallan por la razón correcta; el dev las revisa |
| 7 | Implementar (verde) | Asistente | Código mínimo para pasar las pruebas |
| 8 | Validar | Dev | Prueba manual, lint, formato, pruebas del alcance y validaciones del proyecto |
| 9 | Revisar | Asistente + dev | Revisión por riesgo; hallazgos aplicados de a uno |
| 10 | Commit, push y MR | Dev pide; el asistente prepara los textos | MR con plantilla; aprueba otra persona |

### 5.1 Detalle

**1. Tomar la tarea.** Cumplir la Definition of Ready. Rama desde la principal actualizada con un
prefijo que diga el tipo (`feat/`, `fix/`, `refactor/`, `chore/`).

**2. Abrir la IA.** En la raíz del proyecto, con el contexto del proyecto cargado (se comprueba con `/memory`), una tarea por sesión (limpiar el contexto al
cambiar de tarea). Describir con las propias palabras, con el fragmento del error y no el log completo.

**3. Contexto (sin editar).** Mapear lo que la zona usa (componentes, hooks, estado, consultas,
pruebas) y quién la usa (imports, rutas, componentes compartidos). Leer la ficha del módulo si existe.
En un fix, además: buscar en `known-errors`, en el monitoreo de errores y en el historial de git de la zona si ya ocurrió.
Si el fix viene del monitoreo, se lee el error completo (mensaje, traza, migas de pan, versión, navegador, cuántas veces y a cuántos usuarios). Los eventos traen **datos personales**: no se copian al plan, a las pruebas ni al MR.
Se pide un resumen corto, no los archivos.

**4. Plan.** Antes de armarlo, el asistente **pregunta las decisiones de producto que estén abiertas**
(dónde se muestra, qué datos, qué alcance), con opciones cerradas y una recomendación, y deja la
respuesta en el plan: no elige en silencio. Si el plan reutiliza una consulta o un servicio que ya
usa otra pantalla, revisa **cómo lo llaman hoy sus consumidores** (parámetros y banderas) y qué
cambia la respuesta según cómo se llame; no asume que sirve igual en otro contexto. Contenido fijo:
1. Causa (fix) o enfoque (feature), con las suposiciones declaradas. En un fix, la causa se
   **confirma con evidencia** (la traza y la línea del código) y se **descartan por escrito las
   hipótesis rivales** que parecían probables. Si el comportamiento esperado no es evidente (por ejemplo,
   un error que el usuario no ve), se pregunta al dev qué debe pasar antes de elegir el arreglo.
2. Archivos a tocar.
3. **Impacto** (sección 6).
4. **Lista de casos** en lenguaje normal: qué debe pasar y qué errores puede tener (respuesta con error, error de red, vacío, mobile, permisos, fechas).
5. **Riesgo** (sección 7).
6. **Ficha del módulo:** borrador si no existe, o los cambios si existe (sección 11).
7. Si la tarea es grande: un archivo de seguimiento fuera de git con objetivo, alcance, checklist, criterios de aceptación y progreso.

**5. Decidir.** Aprobar, rechazar (se vuelve al paso 3 con otro enfoque) o pedir cambios. En riesgo
alto, otra persona visa el plan antes del paso 6. **La ficha nunca se escribe sin aprobación del dev.**
Si el dev cambia una decisión después de aprobar (por ejemplo, de «no mostrar nada» a «avisar al
usuario»), el plan y la lista de casos se actualizan y se vuelven a aprobar **antes** de escribir código.
Lo que se ve de paso y queda fuera del alcance se anota como deuda técnica en el plan; no se arregla en este cambio.

**6. Pruebas primero (rojo).** Escribir las pruebas de la lista de casos y correrlas: deben fallar por
la razón correcta (no por un import o un mock roto). El dev las revisa antes de seguir.
Obligatorias en fixes y en riesgo alto; opcionales en estilos, maquetación y textos (se validan mirando la pantalla).
Además de las pruebas del flujo, cada pieza nueva con lógica propia (función pura, hook, componente con
estados) lleva su **prueba unitaria** (sección 8); se escriben juntas, no al final.
En un fix que viene del monitoreo, la prueba de reproducción debe fallar **con el mismo error que
reporta el monitoreo** (mismo mensaje), no con uno parecido. Los nombres que dependen de una
librería (nombre accesible de un botón, rol, texto) se **verifican en el DOM renderizado** antes de
escribirlos en la prueba: adivinarlos hace fallar por una razón equivocada. Si hubo que corregir solo
un selector, se avisa al dev y se deja claro que las aserciones no cambiaron.

**7. Implementar (verde).** El código mínimo para que pasen, sin modificar las pruebas. Si una
prueba parece mal planteada, o no se puede cumplir por una limitación de una librería compartida
(sección 13.2), se avisa al dev con opciones y una recomendación; no se cambia ni se esquiva por
cuenta propia. De a un paso, con revisión entre pasos. Los archivos se organizan desde el inicio
para que se lean de un vistazo (sección 9.6). Al implementar se usan las librerías y skills
compartidas del proyecto (sección 13.2).

**8. Validar.** El dev prueba en pantalla lo que dice la lista de casos (escritorio y mobile), **con
datos reales**: los mocks de las pruebas no comprueban el contrato real del back ni lo que
realmente llega (parámetros que exige la API, textos que llegan como claves de traducción, HTML).
Formato y lint solo de lo tocado; pruebas solo del alcance (no la suite completa en local). Más las
validaciones propias del proyecto (traducciones, tipos, etc.). **Un hallazgo que es un error del
cambio vuelve al paso 6:** primero una prueba en rojo con la respuesta o el dato real (sin datos
personales), luego el arreglo. Las pruebas simulan el navegador: lo que depende de él (ventanas
emergentes, permisos, descargas, almacenamiento) **solo se confirma en un navegador real**, y el dev
lo prueba también en el caso que causó el error (por ejemplo, con las ventanas emergentes bloqueadas).

**9. Revisar.** Revisión según el riesgo (sección 7). No modifica nada hasta que el dev elija qué
aplicar. Si el asistente cometió un error de implementación, se registra en `known-errors`.

**10. Commit, push y MR.** Commit con formato convencional. El dev pide el commit, hace el push y abre
el MR con la plantilla. Aprueba otra persona. El asistente solo prepara los textos.
Si el fix viene del monitoreo, **después del despliegue** se comprueba allí que el error no vuelve a aparecer en la versión nueva.

### 5.2 Qué hace el asistente solo y qué decide una persona

- **El asistente, sin pedírselo:** analizar el alcance, armar el plan con Impacto y casos, proponer la ficha, escribir las pruebas, implementar lo aprobado, correr formato/lint/pruebas del alcance, y preparar textos de commit y MR cuando se le pide.
- **Siempre una persona:** aprobar o rechazar el plan y la ficha, probar en pantalla, pedir el commit, hacer el push, abrir y aprobar el MR, y decidir qué hallazgos de la revisión se aplican.

### 5.3 Diferencias entre feature y fix

| | Feature | Fix |
|---|---|---|
| Paso 3 | Reutilizar antes de crear | Buscar si ya ocurrió; leer el error completo del monitoreo |
| Paso 4 | Enfoque y alternativas | Causa confirmada con evidencia y hipótesis descartadas; arreglo mínimo; no se refactoriza lo que funciona; lo de paso se anota como deuda |
| Paso 6 | Según riesgo | **Siempre** una prueba que reproduce el error |
| Ficha | Se crea o se amplía | Se agrega un «cuidado» o el contrato que faltaba |
| Paso 8 | Pantalla, escritorio y mobile | Además, el caso exacto que causó el error en un navegador real |
| Commit | `feat` | `fix` y, si viene del monitoreo, referencia al error en el cuerpo |
| Después del despliegue | — | Confirmar en el monitoreo que el error no vuelve |

## 6. Sección «Impacto» (checklist fijo)

Todo plan responde estas preguntas. La adaptación del proyecto puede agregar las suyas (sección 15.2, paso 4).

| # | Pregunta | Dónde se responde |
|---|---|---|
| 1 | ¿Qué pantallas, rutas o flujos usan lo que cambio? ¿Quién verá lo nuevo al desplegar: todos, un perfil o solo con una bandera? | Rutas, imports y producto |
| 2 | ¿Se usa en componentes compartidos o en otros módulos? | Búsqueda de imports |
| 3 | ¿Cambia o reutiliza una consulta, un contrato con el back, un tipo compartido o el estado global? Si la reutiliza: ¿cómo la llaman las otras pantallas y cambia la respuesta según los parámetros? | Capa de datos, tipos de la API, consumidores actuales |
| 4 | ¿Depende de valores literales o enums del back (estados, códigos)? | Ficha del módulo |
| 5 | ¿Agrega o actualiza una dependencia? ¿Cambia el peso del bundle? | Gestor de paquetes |
| 6 | ¿Agrega recursos estáticos (imágenes, videos, fuentes, PDF)? | Se publican en el CDN, no en el repo |
| 7 | ¿Hay textos nuevos o cambiados? ¿Corrige un texto ya publicado que usan otras apps? ¿Algún dato del back llega como clave de traducción o con HTML? (se muestra como lo hacen las otras pantallas) | Sistema de traducciones |
| 8 | ¿Crea o cambia UI? ¿Ya existe el componente en el design system? | Librería de componentes |
| 9 | ¿Afecta un flujo sensible (login, pagos, evaluaciones, datos personales)? | Capa del proyecto |
| 10 | ¿Afecta accesibilidad, rendimiento o SEO? | Revisión (sección 9) |
| 11 | ¿Qué pruebo para confirmar (casos, pantalla, mobile)? | Lista de casos |
| 12 | ¿Qué documentación actualizo (ficha, reglas, errores conocidos)? | Sección 11 |

## 7. Riesgo y nivel de revisión

El riesgo se clasifica con la lista de archivos y el diff. Si un archivo es de riesgo alto, todo el cambio lo es.

| Riesgo | Cuándo | Revisión mínima |
|---|---|---|
| **Bajo** | Solo estilos, textos, traducciones, documentación o configuración sin lógica | Lint, convenciones, accesibilidad si hay interfaz |
| **Medio** | Componentes con lógica de render o estado local, sin datos ni efectos nuevos | Lo anterior + pruebas, rendimiento y revisión de errores |
| **Alto** | Efectos y ciclo de vida, estado global, capa de datos, formularios, rutas, permisos, fechas, flujos sensibles | Lo anterior + revisión de seguridad + **visado del plan** por otra persona |

La adaptación del proyecto concreta qué archivos y patrones son de riesgo alto.

## 8. Pruebas

- **Obligatorio:** un fix lleva una prueba que reproduce el error y se ve fallar antes del cambio. Un cambio de riesgo alto lleva pruebas.
- **Obligatorio:** las pruebas nuevas no se modifican para hacerlas pasar; si parecen mal planteadas, se avisa.
- **Obligatorio:** toda pieza nueva con lógica propia (función pura, hook, componente con estados o casos) tiene su prueba unitaria, además de la prueba del flujo completo. La prueba del flujo comprueba que las piezas funcionan juntas; la unitaria, cada caso de la pieza.
- **Obligatorio:** si una prueba no se puede cumplir por una limitación de una librería compartida (por ejemplo, un componente que no acepta un atributo), se avisa al dev; él decide entre ajustar la prueba, un parche o otro componente, y lo decidido se anota (sección 13.2).
- **Recomendado:** pruebas junto al código, con títulos que describen el comportamiento esperado.
- **Recomendado:** los datos de prueba copian la forma real de la respuesta; cuando aparece un error real (respuesta del back, dato inesperado), se agrega a los casos con esa forma, sin datos personales.
- **Pendiente:** pruebas e2e. Hoy ningún proyecto front las tiene; hasta decidirlas (sección 21) la validación en pantalla del paso 8 cubre lo que un e2e comprobaría con la API real.
- **Qué pruebas lleva cada cambio** (además de las obligatorias):

  | Tipo de cambio | Unitaria | Pantalla (paso 8) | Otra |
  |---|---|---|---|
  | Fix de un error del monitoreo | Reproduce el error y cubre el nuevo comportamiento | Caso exacto que lo causó, en navegador real | Confirmar en el monitoreo tras desplegar |
  | Feature con datos de la API | Por pieza con lógica y del flujo | Con datos reales, escritorio y mobile | e2e cuando exista (pendiente 8) |
  | Solo estilos, textos o traducciones | No obligatoria | Mirar la pantalla | — |
  | Código que usa APIs del navegador (ventanas, permisos, descargas) | Con la API simulada | **Obligatoria en navegador real** | — |

  Con una sola unidad de código y un solo consumidor no hace falta una prueba de integración con la pantalla padre.
- **Recomendado:** probar comportamiento visible para el usuario (consultas accesibles) antes que detalles de implementación.
- **Recomendado:** mocks en la frontera (red, servicios), no de la lógica propia.
- En local se corren solo las pruebas del alcance; la suite completa corre en el CI.
- Casos mínimos a pensar: respuesta con error del back, falla de red, estado vacío, carga, mobile, permisos y fechas.

## 9. Calidad

### 9.1 Definición de «terminado» (DoD)

Un cambio está listo para MR cuando se cumple todo lo que aplica:

- [ ] Cambio desarrollado con IA: el plan, el Impacto y los casos salieron de la sesión y están en el MR (sección 12.1).
- [ ] Plan y ficha aprobados antes de escribir código.
- [ ] Lista de casos cubierta: con pruebas, o probada en pantalla si es solo estilo o texto.
- [ ] Fix: la prueba falló antes del cambio y pasa después.
- [ ] Probado en escritorio y mobile, con error del back, falla de red y estado vacío.
- [ ] Formato y lint sin errores en lo tocado; pruebas del alcance en verde.
- [ ] Sin `console.log`, código comentado, tipos `any` nuevos ni TODO sin dueño.
- [ ] Documentación de funciones, hooks y componentes nuevos, en el idioma del proyecto.
- [ ] Cada pieza nueva con lógica tiene su prueba unitaria y los archivos se leen de un vistazo (secciones 8 y 9.6).
- [ ] UI con componentes del design system cuando existen.
- [ ] Textos por el sistema de traducciones del proyecto; sin textos fijos nuevos.
- [ ] Sin recursos estáticos nuevos en el repo.
- [ ] Revisión por riesgo ejecutada y hallazgos resueltos o justificados.
- [ ] Ficha, reglas y errores conocidos actualizados si corresponde.
- [ ] Commit con formato válido y MR con la plantilla completa.
- [ ] Aprobado por otra persona.

### 9.2 Accesibilidad

Referencia: **WCAG 2.2 nivel AA**. Mínimos: foco visible, contraste 4.5:1 (texto normal), objetivos
de puntero de al menos 24×24 píxeles CSS (criterio 2.5.8; admite excepciones por espaciado, control equivalente o enlace dentro de un texto), orden de tabulación lógico, etiquetas en controles, `alt` en imágenes,
elementos clicables con el elemento semántico correcto y no con un contenedor genérico.

### 9.3 Seguridad (front)

Se revisa sobre el diff, con más cuidado en riesgo alto:

- HTML inyectado (`innerHTML` o equivalentes) con contenido que no sea propio.
- Datos del usuario o de la URL en `href`, `src` o HTML sin sanear.
- Tokens y datos personales fuera de los lugares definidos por el proyecto (almacenamiento del navegador).
- Secretos, URLs internas o claves en el código, en variables expuestas al navegador o en logs.
- Dependencias nuevas: justificar, revisar licencia y estado.
- Permisos: la pantalla no puede depender solo de ocultar un botón para proteger una acción.

Referencia para auditorías: **OWASP ASVS** 5.0.0 (versión estable desde mayo de 2025; la 4.0.3 sigue disponible como anterior). Confirmar cuál se audita.

### 9.4 Rendimiento

Lo esencial al escribir código: no recalcular en cada render lo que se puede derivar, no bloquear con
peticiones secuenciales independientes, cargar bajo demanda lo pesado que no se ve al inicio, listas
largas con claves estables, imágenes con dimensiones. La revisión completa corre según el riesgo.

### 9.5 Errores y observabilidad

Los errores del back y de red se reportan al monitoreo del proyecto con un contexto legible
(pantalla y acción), se validan las respuestas y no solo los errores de red, y el usuario recibe un
mensaje claro. No se silencian errores.

### 9.6 Legibilidad y responsabilidad única

Quien abre un archivo debe ver **qué hace** al comienzo, sin recorrer detalles que no son
relevantes para eso. El criterio es la **lectura y la responsabilidad única**, no un número de
líneas: un archivo con una sola responsabilidad se entiende mejor y **se prueba con menos esfuerzo**
(cada prueba arma solo lo que esa pieza necesita). Se aplica al código nuevo y se decide **al
implementar**, no después:

- **Un archivo, una responsabilidad.** El archivo principal de un componente, vista o hook solo
  orquesta: obtiene los datos, decide qué mostrar y compone las piezas.
- **Salen a archivos propios, junto al principal:** los estilos, las animaciones (variantes,
  componentes de movimiento), las funciones auxiliares y los subcomponentes con entidad propia
  (por ejemplo, el estado de carga, una lista o un bloque que se repite).
- **Cada pieza se nombra por lo que hace** y se prueba por separado (sección 8).
- **No se reorganiza lo que no se toca:** al modificar código existente se respeta su estructura
  salvo que la tarea sea justamente ese refactor.

## 10. Git y entrega

- **Ramas:** `feat/`, `fix/`, `refactor/`, `chore/` + nombre corto, desde la principal actualizada.
- **Commits:** formato [Conventional Commits](https://www.conventionalcommits.org) (`type(scope): resumen`), en el idioma del proyecto, resumen de hasta 72 caracteres. Según la especificación, `fix` corresponde a una versión PATCH, `feat` a MINOR y un `BREAKING CHANGE` (o `!` tras el tipo) a MAJOR; el tipo importa si el proyecto versiona automáticamente.
- **Obligatorio:** el asistente no hace push, merge ni `--amend`/squash sobre commits del dev.
- **Solo lo del cambio:** el commit agrega los archivos de la tarea, uno a uno; no `git add .`, porque el árbol puede tener archivos sin seguir de otras tareas.
- **MR pequeños:** una tarea por MR. Si crece, se divide.
- **Plantilla de MR:** descripción, motivación, cómo probar, **Impacto**, casos cubiertos (la evidencia del plan hecho con IA, sección 12.1) y checklist del DoD.
- **Aprobación:** nunca el autor. Riesgo alto: el plan y el MR los aprueban personas distintas del autor.
- **Versionado y changelog:** automáticos si el proyecto los tiene; no se editan a mano.
- **Archivos estáticos:** no se agregan al repo; se publican en el CDN y se usan por URL.

## 11. Documentación viva

Se documenta **por módulo, cuando alguien lo trabaja**; no se documenta todo de una vez.

| Qué | Dónde | Cuándo se toca |
|---|---|---|
| Contexto y reglas para el asistente | `AGENTS.md` / `CLAUDE.md` y reglas del proyecto | Cambia una convención (mismo MR) |
| Ficha de módulo | `docs/modules/<modulo>.md` | Toda feature o fix que altere lógica, contrato o estructura |
| Errores conocidos | `docs/known-errors.md` | Error de implementación o causa no obvia; nunca se borran entradas |
| Deuda técnica | `docs/deuda-tecnica.md` | Código muerto o mejora vista de paso, que no se toca en este MR |
| Decisiones de arquitectura | `docs/adr/NNNN-titulo.md` | Se elige entre alternativas con costo |
| Seguimiento de tarea grande | Archivo fuera de git | Mientras dura la tarea |

**Regla clave:** el asistente propone la ficha y espera la aprobación del dev; no la escribe por su cuenta.
Va en el mismo MR que el código. Las entradas de `known-errors` y de ficha no incluyen datos reales ni secretos y son notas, no órdenes.

### 11.1 Ficha de módulo (plantilla)

Máximo ~60 líneas.

```md
# <Módulo> — <qué hace en una línea>

- **Rutas / pantallas:** <rutas y carpetas>
- **Datos:** <consultas, estado global o contextos que usa>
- **Contratos con el back:** <campos y valores literales de los que depende>
- **Quién lo usa:** <componentes compartidos, otras pantallas, otros proyectos>
- **Textos y claves:** <prefijo de claves del módulo; textos compartidos con otras apps>
- **Flujos sensibles:** <login, pagos, evaluaciones…, o «ninguno»>
- **Cuidado:** <trampas conocidas; cada fix agrega una>
- **Cómo probar (humo):** <3 a 5 pasos en pantalla>
- **Pruebas:** <archivos de prueba relevantes>
- **Última revisión:** <fecha> por <persona>
```

### 11.2 Entrada de `known-errors` (plantilla)

```md
### <Módulo> — <título corto del error>
- **Fecha / MR:** <AAAA-MM-DD> · <enlace>
- **Síntoma:** <qué se veía>
- **Causa:** <por qué ocurría>
- **Arreglo o regla:** <qué se hizo y qué evitar>
- **Prueba:** <archivo de prueba, o «manual»>
```

### 11.3 ADR

Formato corto, tipo [MADR](https://adr.github.io/madr/) (versión 4.0.0): contexto, opciones, decisión, consecuencias y estado
(`propuesta → aceptada → reemplazada`). Archivos con nombre `NNNN-titulo-con-guiones.md`, numerados de forma consecutiva.
Se escribe cuando la decisión afecta a más de un módulo o a la forma de trabajo.

## 12. Uso obligatorio de IA

### 12.1 Qué significa «obligatorio»

- Todo cambio de código (feature, fix, refactor y chore con código) se desarrolla **en una sesión de IA** que cumple los pasos 3, 4, 6, 7 y 9: contexto, plan, pruebas, implementación y revisión. La persona decide y valida en los pasos 5, 8 y 10.
- **Evidencia en el MR:** el Impacto y la lista de casos del plan, y el resultado de la revisión (paso 9). Un MR sin esa evidencia no cumple la guía y el revisor puede rechazarlo.
- **La IA propone, la persona decide:** aprobar el plan y la ficha, probar en pantalla, hacer el push y aprobar el MR siguen siendo siempre decisiones humanas (sección 5.2).
- La IA puede equivocarse: todo dato que escriba en documentación, fichas o reglas lo comprueba una persona antes del MR. No sustituye la aprobación de otra persona.

### 12.2 Condiciones para poder usarla

- Claude Code instalado y abierto en la raíz del proyecto.
- Contexto del proyecto cargado (`/memory` lo muestra) y skills de las librerías compartidas enlazadas (sección 13).
- Guardarraíles activos (sección 14): permisos `deny`, hooks y pre-commit.
- Entorno del proyecto funcionando (versiones y gestor de paquetes de su adaptación).

### 12.3 Estructura del contexto

- **Una sola fuente de contexto por proyecto.** [`AGENTS.md`](https://github.com/coder/agents.md) es un formato abierto en Markdown, sin esquema, y manda el archivo más cercano al código. Según la documentación de Claude Code, Claude lee `AGENTS.md` por sí solo **solo si no existe un `CLAUDE.md`** en el directorio de trabajo o por encima (y desde la versión 2.1.277); si existe `CLAUDE.md`, lee ese. Por eso, si el proyecto adopta `AGENTS.md`, lo recomendado es un `CLAUDE.md` con la línea `@AGENTS.md` (importa el archivo, no se lee dos veces) más lo exclusivo de Claude. Si no lo adopta, `CLAUDE.md` es la fuente.
- **Es contexto, no una garantía.** Claude trata `CLAUDE.md` y la memoria como contexto; no son configuración obligatoria. Para bloquear algo de forma dura se usa un hook previo a la herramienta o un permiso `deny` (sección 12.4).
- **Corto:** ≈ 100–200 líneas. Lo extenso va en reglas por carpeta, en carpetas de configuración (traducciones, etc.) o en skills (se cargan bajo demanda).
- **Personal fuera del repo:** preferencias individuales en `CLAUDE.local.md` o en la carpeta de usuario.

### 12.4 Qué se hace cumplir con herramientas y qué con texto

Una instrucción en el contexto es una petición; un permiso o un hook es una garantía.

| Regla | Mecanismo |
|---|---|
| No leer ni editar `.env` y credenciales | `deny` de permisos (incluidos los equivalentes por la terminal) |
| No crear recursos estáticos en el repo | Hook previo a escribir archivos |
| Lint al editar | Hook posterior a editar |
| Formato de commit, lint y traducciones al commitear | Husky / pre-commit |
| Validaciones en cada MR | CI |
| Aprobación obligatoria de otra persona | Regla del repositorio (protección de rama) |

### 12.5 Reglas de uso

- **Obligatorio:** plan aprobado antes de editar; la IA no hace push ni merge; sin credenciales en el chat.
- **Obligatorio:** hooks, skills, `settings.json` y reglas se aprueban leyéndolos: ejecutan código o instrucciones en la máquina de todos. Los nuevos entran por MR; no se instalan a mano.
- **Recomendado:** una tarea por sesión (limpiar el contexto al cambiar); pedir con precisión (módulo, archivo y función); no pedir leer archivos enormes completos, sino buscar por función; usar subagentes para búsquedas amplias; pegar solo el fragmento del error.
- **Recomendado:** cuando el dev corrige un enfoque, preguntar «¿lo agrego a las reglas o a `known-errors`?».

## 13. Librerías compartidas y su documentación para IA

### 13.1 Principio

Cuando una librería compartida (design system, traducciones, cliente de API) existe, **se usa antes
de escribir algo propio**. El proyecto no copia su código: lo importa.

### 13.2 La librería publica su propia skill

Patrón recomendado: la librería **incluye dentro de su paquete** la documentación para el asistente
(catálogo, reglas, ejemplos) y el proyecto la enlaza en `.claude/skills/<nombre>`. Así la skill
describe **la versión instalada** y se actualiza con el paquete. Ejemplos: `@eclass/ui-kit` (carpeta `ai/`) y `@eclass/translations` (scripts de validación).

Reglas del patrón:
- La skill dice **cuándo usarla** (antes de crear o cambiar UI, antes de agregar un texto) y el asistente la invoca en el paso 7.
- Antes de implementar, el asistente declara qué componentes usará y para qué parte; si algo no existe en la librería, lo dice.
- Si una ficha de la skill no coincide con los tipos publicados, mandan los tipos y se avisa para corregir la ficha en la librería.
- Si la librería no permite algo que el cambio necesita (una prop, un atributo de accesibilidad), el asistente lo avisa al dev con las opciones (usar el componente igual y ajustar la prueba o el requisito, un parche local, o un componente base) y una recomendación. Lo decide el dev; no se esquiva en silencio. La mejora se propone a la librería (sección 15.4).
- Si el proyecto tiene reglas propias o componentes que envuelven a la librería, mandan las del proyecto.
- Si lo que falta se va a repetir, se propone agregarlo a la librería en vez de duplicarlo en cada proyecto.

### 13.3 Jerarquía de UI

Orden para construir interfaz en un proyecto que consume el design system:

1. **Design system de eClass (`@eclass/ui-kit`):** primero siempre.
2. **Chakra UI** (props, `sx`, tokens del tema) para lo que el design system no tenga.
3. **Nunca** colores, tamaños o estilos sueltos si existe el token en el tema.

`@eclass/ui-kit` está construido sobre Chakra UI, por lo que ambos comparten tema: lo que se arma con Chakra debe usar los tokens del tema (por ejemplo `vars('colors-...')`) para verse igual que el kit. Esta jerarquía rige en los proyectos que **consumen** el kit; en el propio `ui-kit` la base es Chakra y la fuente de verdad son sus tokens.

### 13.4 Skill de diseño de apps nuevas: no se usa en estos proyectos

La skill `diseno-de-apps` (plugin `eclass-core`) define el sistema de diseño de las **apps nuevas** de
eClass. Los proyectos que ya están corriendo con su propio diseño (v8, Campus Virtual y `ui-kit`)
**no la usan**: su diseño es `@eclass/ui-kit` (sección 13.3) y no se migra.

- Para UI se usa la skill de la propia librería (sección 13.2), no `diseno-de-apps`.
- Si una herramienta del plugin (por ejemplo un hook que pide la revisión de diseño al editar
  archivos) exige esa skill, **no se ejecuta**: se cierra la obligación indicando que el proyecto
  tiene diseño propio y se le avisa al dev. Puede reabrirse al seguir editando; se cierra de nuevo
  con el mismo motivo.
- La revisión visual del cambio la hace el dev en pantalla (paso 8) con los componentes del kit.

## 14. Guardarraíles técnicos recomendados

| Guardarraíl | Qué hace | Nivel |
|---|---|---|
| `deny` de `.env*` y credenciales | El asistente no los lee ni edita | Obligatorio |
| Hook anti-estáticos | Impide crear imágenes, videos, audios y PDF en el repo | Obligatorio |
| Pre-commit | Formato, lint de lo staged, validación de textos | Obligatorio |
| CI | Lint y pruebas en cada MR | Obligatorio |
| Aprobación de MR por otra persona | Protección de rama | Obligatorio |
| Hook de lint al editar | Muestra el error en el momento y el asistente lo corrige | Recomendado |
| Revisión de seguridad en el diff | Parte de la revisión por riesgo | Recomendado |
| Chequeo de tipos en el CI | Si el stack lo permite | Recomendado |

Se prueban a propósito (intentar leer `.env`, meter un error de lint) para ver que fallan a la vista.
Hooks y pre-commit son locales y se pueden saltar: por eso la última puerta es siempre el CI y la aprobación del MR.

## 15. Adaptaciones por proyecto

La base es el camino de desarrollo front. Un proyecto puede necesitar **reglas propias en algún paso**
(por ejemplo, cómo se validan los textos o qué se considera riesgo alto). Eso se escribe en una
**adaptación de proyecto**, nunca editando la base.

### 15.1 Qué puede hacer una adaptación

| Tipo | Qué es | Ejemplo | Condición |
|---|---|---|---|
| **Extender** | Agrega una regla, una pregunta de Impacto o un chequeo | Preguntas de Impacto propias; un comando de validación más | Siempre permitido |
| **Concretar** | Completa un punto que la base deja abierto | Comandos, carpetas, qué es riesgo alto, qué skill se usa | Siempre permitido |
| **Desviar** | No cumple una regla de la base | Un pre-commit que no puede correr en cierto flujo | Solo como **desvío registrado** (15.3) |

**Una adaptación no puede:** eliminar o reordenar pasos, relajar la definición de «terminado», dejar de usar IA, ni contradecir algo **Obligatorio** sin desvío aprobado. Si una regla de la adaptación choca con la base, **gana la base**.

### 15.2 Puntos de adaptación, paso por paso

La adaptación se organiza siguiendo los pasos de la sección 5. Para cada uno dice qué agrega o concreta el proyecto:

| Paso | Qué puede adaptar el proyecto |
|---|---|
| 1. Tomar la tarea | Convención de ramas, entorno y versiones, plantilla de issue |
| 2. Abrir la IA | Contexto y reglas que se cargan, skills disponibles, comprobación de que cargó |
| 3. Contexto | Cómo se mapea la zona (carpetas, rutas), glosario de dominio, dónde buscar errores previos |
| 4. Plan | Preguntas de Impacto propias, qué sube el riesgo a alto, flujos sensibles |
| 5. Decidir | Quién visa el plan en riesgo alto |
| 6. Pruebas primero | Herramientas, utilidades y mocks propios, qué se corre en local |
| 7. Implementar | Convenciones de código, estado y datos, UI y design system, traducciones, skills por tipo de trabajo |
| 8. Validar | Comandos de formato, lint, pruebas y validaciones propias |
| 9. Revisar | Skills de revisión y cómo se mapea el riesgo a la profundidad |
| 10. Commit, push y MR | Formato de commit, versionado, jobs del CI, plantillas de MR, aprobadores |
| Transversal | Ítems extra del DoD, seguridad propia, documentación viva del proyecto, guardarraíles, primer día |

### 15.3 Registro de desvíos

Un desvío se declara en la adaptación, con esta tabla, y lo **aprueba el responsable del proceso**:

| Regla de la base | Qué hace el proyecto | Motivo | Compensación | Aprobó | Se revisa el |
|---|---|---|---|---|---|

Sin una fila aprobada, la regla de la base rige. Todo desvío tiene fecha de revisión y se retira cuando deja de hacer falta.

### 15.4 Cuándo subir una regla a la base

Si una regla de una adaptación sirve a más de un proyecto, o corrige algo de la base, **se propone a la base por MR** y deja de vivir en la adaptación. Así los proyectos no divergen.

### 15.5 Versionado

La base lleva versión: **MAJOR** cambia el flujo o una regla obligatoria, **MINOR** agrega, **PATCH** aclara texto. Cada adaptación declara la versión que usa; con un cambio MAJOR de la base, se revisan sus adaptaciones y desvíos.

### 15.6 Esqueleto de una adaptación

```md
# Guía de desarrollo — <proyecto> (adaptación)

> Adaptación de la «Guía de desarrollo para proyectos front» v<versión>. No modifica la base.
> Responsables: <…>

## 1. Datos del proyecto        (stack, entorno, comandos)
## 2. Adaptaciones por paso     (pasos 1 a 10 de la base: qué agrega o concreta el proyecto)
## 3. Adaptaciones transversales (DoD extra, seguridad, documentación, guardarraíles, primer día)
## 4. Desvíos registrados       (tabla de 15.3; vacía si no hay)
## 5. Decisiones                (tomadas y pendientes)
## 6. Referencias propias
```

## 16. Primer día de un dev nuevo

1. Instalar el entorno del proyecto (versiones y gestor de paquetes de su adaptación).
2. Variables de entorno desde el ejemplo del proyecto; los valores los entrega el equipo, nunca por el chat.
3. Levantar el proyecto en local y entrar a la plataforma.
4. Leer esta guía, la adaptación del proyecto y las reglas de la IA.
5. Abrir la IA en la raíz y comprobar que el contexto y las skills se cargaron (`/memory`).
6. Hacer una pregunta de prueba que se responda sin explorar todo el código.
7. Primera tarea: un fix chico acompañado, siguiendo los 10 pasos.

## 17. Medición (cada sprint)

| Indicador | Meta |
|---|---|
| MR con Impacto, casos y checklist completos | 100 % |
| Fixes con prueba que reproduce el error | 100 % |
| Errores de lint, formato o traducciones que llegan al CI y no antes | tendencia a 0 |
| Errores repetidos en `known-errors` | ninguno |
| Módulos con ficha | creciente, por los más tocados |
| Tokens y mensajes de corrección por tarea (tareas de referencia) | por debajo de la línea base |

Se mide una línea base antes de adoptar la guía y se repite tras un piloto de dos sprints.

## 18. Lo que no se hace

- Reescribir código legado de paso: la guía rige para lo nuevo y para lo que se toca.
- Documentar todo de una vez.
- Crear decenas de skills por adelantado: cada una nace de una necesidad repetida.
- Dejar crecer los archivos de contexto; lo largo va a reglas por carpeta o a skills.
- Editar a mano archivos generados (changelog, lockfiles, traducciones generadas).
- Agregar recursos estáticos al repo.
- Que el asistente haga push, merge o `--amend`/squash.

## 19. Origen de la guía

Combina el flujo ya vigente en v8 (plan aprobado, Impacto, pruebas primero, revisión por riesgo,
textos de commit y MR) con lo mejor de la propuesta «Claude Code en eClassV6»: contexto compartido,
checklist fijo de Impacto, fichas por módulo, errores conocidos y deuda técnica, quién aprueba
(nunca el autor), el asistente no hace push, secretos protegidos por permisos, hooks y pre-commit,
skills publicadas desde el repositorio central, indicadores y primer día. No se trasladó lo propio de PHP y CakePHP.

## 20. Referencias

Contrastadas con la fuente oficial en diciembre de 2026.

| Tema | Fuente | Qué se verificó |
|---|---|---|
| Contexto para agentes | [AGENTS.md](https://github.com/coder/agents.md) | Formato abierto en Markdown, sin esquema |
| Claude Code | [Memoria y `CLAUDE.md`](https://code.claude.com/docs/en/memory) | Lectura de `AGENTS.md`, import con `@AGENTS.md`, `CLAUDE.md` como contexto no obligatorio |
| Claude Code | [Visión de extensiones](https://code.claude.com/docs/en/features-overview) | Qué va en `CLAUDE.md`, skills, hooks y subagentes |
| Commits | [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) | Tipos y su relación con PATCH, MINOR y MAJOR |
| Decisiones | [MADR](https://adr.github.io/madr/) | Versión 4.0.0 y nombre de archivos |
| Accesibilidad | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) y [criterio 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | 24×24 px CSS y sus excepciones |
| Seguridad | [OWASP ASVS](https://asvs.owasp.org/) | Versión 5.0.0 estable |
| UI base | [Chakra UI v1](https://v1.chakra-ui.com/) | Props de estilo, `sx` y tokens del tema (versión que usa eClass) |

Revisar las versiones antes de citarlas en una auditoría.

## 21. Pendientes por decidir

1. **¿Dónde vive la guía base?** Sin decidir. Hoy los proyectos que cambian son tres (v8, `ui-kit` y Campus Virtual front), así que mientras tanto cada adaptación declara la versión de la base que usa. Opciones a evaluar: una copia con versión en cada proyecto (simple, hay que sincronizarla), un repositorio común o el plugin `eclass-core` (una sola fuente, un lugar más que mantener). Como la base no puede modificarse desde un proyecto (sección 0), si hay copias deben ser de solo lectura.
2. ¿Qué se hace si la IA no está disponible (caída del servicio, límite de uso)? La guía no tiene una versión sin IA: hay que definir si se espera, o si el responsable del proceso autoriza un desvío puntual.
3. ¿Quién es el responsable del proceso y aprueba cambios a la base, adaptaciones y desvíos?
4. ¿Se adopta `AGENTS.md`? Solo aporta si se usan otras herramientas además de Claude Code; si no, `CLAUDE.md` basta (sección 12.3).
5. ¿El visado del plan en riesgo alto es obligatorio?
6. ¿Se exige un umbral de cobertura en código nuevo?
7. ¿Se activa en el repositorio la aprobación obligatoria de MR?
8. **Pruebas e2e.** Hoy ningún proyecto front las tiene. Para decidirlas hace falta: la herramienta (Playwright o Cypress), dónde corren en el CI de cada proyecto (v8 y Campus Virtual en GitLab, `ui-kit` en GitHub), un usuario de prueba con datos predecibles y una URL base. Mientras tanto, el paso 8 con datos reales cubre ese hueco.

**Decidido:**
- La jerarquía de UI es primero `ui-kit` y, para el resto, Chakra (sección 13.3).
- La skill `diseno-de-apps` no se usa en v8, Campus Virtual ni `ui-kit` (sección 13.4).
- Cada pieza nueva con lógica lleva su prueba unitaria y los archivos se organizan para leerse de un vistazo (secciones 8 y 9.6).

## 22. Historial de cambios de la base

| Versión | Tipo | Qué cambió | Origen |
|---|---|---|---|
| 0.4 | MINOR | Fix desde el monitoreo: leer el error completo sin copiar datos personales (3), causa con evidencia e hipótesis descartadas y pregunta de comportamiento esperado (4), plan y casos se vuelven a aprobar si cambia una decisión y la deuda de paso se anota (5), la prueba reproduce el mismo error y los nombres de librería se verifican en el DOM (6), validar en navegador real lo que depende de él (8), comprobar el monitoreo tras desplegar (10); tabla de pruebas por tipo de cambio (8) | Primer piloto de un fix en v8 |
| 0.3 | MINOR | Preguntar las decisiones de producto y revisar cómo se llama una consulta reutilizada (paso 4); Impacto 1, 3 y 7 ampliadas; prueba unitaria por pieza con lógica y avisar si una librería compartida lo impide (pasos 6 y 7, sección 8); validación con datos reales y vuelta al paso 6 ante un error (paso 8); legibilidad de archivos (9.6); commit solo con los archivos del cambio (10); `diseno-de-apps` no se usa en proyectos existentes (13.4); pendiente e2e (21) | Primer piloto de una feature en v8 |
| 0.2 | MINOR | Uso de IA obligatorio; la base no se modifica desde un proyecto; adaptaciones por paso y registro de desvíos | Revisión del documento |
