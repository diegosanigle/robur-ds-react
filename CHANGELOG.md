# @robur-ds/react

## 1.0.6

### Patch Changes

- [`f3db574`](https://github.com/diegosanigle/robur-ds-react/commit/f3db574473c7d2d3ac0afbb97d7ced45e5960fd4) Thanks [@diegosanigle](https://github.com/diegosanigle)! - Los patrones se comportan mejor mientras algo está en curso y en los casos raros:

  - `FormLayout`: con `submitting`, el botón de cancelar se deshabilita. Salir no detenía el envío.
  - `SessionLog`: con `saving`, no llama a `onDayTypeChange` ni a `onExerciseChange`. Lo que se ve es lo que se está guardando.
  - `Sheet` y `ConfirmSheet`: si la pantalla deja la hoja abierta, cada Escape avisa una sola vez. Antes, a la segunda, se llamaba dos veces a `onClose` o a `onCancel`.
  - `ScreenState`: un `message` vacío enseña el texto de siempre, no un hueco.

  No tienes que cambiar nada si quitas `submitting` y `saving` al terminar, también cuando el envío falla. Si no
  los quitas, la persona no puede cancelar ni corregir.

## 1.0.5

### Patch Changes

- [`04ee865`](https://github.com/diegosanigle/robur-ds-react/commit/04ee865367f923b53868e44e17804ea31565e808) Thanks [@diegosanigle](https://github.com/diegosanigle)! - Los contratos de `ConfirmSheet` y `FormLayout` dicen dos cosas que faltaban: la hoja se cierra y la
  fila se quita a la vez, y los campos pueden ser también `Select`. No tienes que cambiar nada.

## 1.0.4

### Patch Changes

- [`bc36984`](https://github.com/diegosanigle/robur-ds-react/commit/bc369842fc8589fe12366405d9ee14235e94fef5) Thanks [@diegosanigle](https://github.com/diegosanigle)! - Una palabra muy larga, sin espacios, parte en líneas en `EmptyState`, `ScreenState`, `FormLayout`,
  `ConfirmSheet`, `SessionLog`, `Sheet`, `Chip` y `Checkbox`. Antes se salía de la pantalla en un móvil.
  No tienes que cambiar nada.

  El foco ya no se pierde cuando desaparece el botón que lo tenía. En `Sheet` y `ConfirmSheet`, al
  borrar la fila que abrió la hoja, se queda en la lista. En `ScreenState`, al pulsar Reintentar, se
  queda en la pantalla.

## 1.0.3

### Patch Changes

- [`732f165`](https://github.com/diegosanigle/robur-ds-react/commit/732f165054d2059f14d3d66f6cf5c1bd2dae4725) Thanks [@diegosanigle](https://github.com/diegosanigle)! - `Button` ya no dice «Guardando…» al cargar, y se corrigen más casos límite.

  - `Button` con `loading` mantiene su texto. Si quieres que cambie, cambia tú el texto mientras carga.
  - `Button`: en una fila estrecha, una palabra corta como «Cancelar» ya no se parte por la mitad (fallo de la
    1.0.2), y un botón de una línea no se estira hasta el alto del de al lado.
  - `Input` y `Select`: un error que aparece después se anuncia en el lector de pantalla.
  - `Input` y `Select`: con `error`, el campo siempre se marca como inválido, aunque pases `aria-invalid={false}`,
    y con `id=""` la etiqueta sigue unida al campo.
  - `Sheet`: Escape llama a `onClose` una sola vez, y la hoja se cierra solo cuando cambias `open`. Si tu
    `onClose` no cambia `open`, ahora la hoja sigue abierta.
  - `ConfirmSheet` no se puede cerrar mientras `loading` está activo.
  - Los tipos de `Button`, `Input`, `Select`, `Chip`, `Checkbox` y `HeatmapCell` admiten `ref`.
  - El validador avisa de una etiqueta o un botón vacíos, y de un `className` que cambia el aspecto de una pieza.

## 1.0.2

### Patch Changes

- [`ec500b2`](https://github.com/diegosanigle/robur-ds-react/commit/ec500b25fb380e7333c397a0d15dab62ec576777) Thanks [@diegosanigle](https://github.com/diegosanigle)! - Corrige `Button`, `Input` y `Select` en casos límite. No tienes que cambiar nada.

  - `Button` conserva el foco al pasar a `loading`. Mientras carga sigue sin admitir
    clics ni enviar el formulario.
  - `Button` con `type="submit"`: si activas `loading` en `onClick`, el formulario se envía. Antes el
    navegador cancelaba el envío.
  - Una palabra muy larga, sin espacios, parte en líneas en `Button` y en las etiquetas y mensajes de
    `Input` y `Select`. Antes se salía de la pantalla en un móvil.
  - `Input` y `Select`: con `error=""` se vuelve a ver la ayuda.
  - `Input` y `Select`: tu `aria-describedby` se suma al mensaje de ayuda o de error, no lo sustituye.
  - `Input` y `Select` muestran un solo indicador de foco, no dos.

## 1.0.1

### Patch Changes

- [`22121ca`](https://github.com/diegosanigle/robur-ds-react/commit/22121ca8efebc6f2061938a75b6c031540b11398) Thanks [@diegosanigle](https://github.com/diegosanigle)! - El validador (y `validate_code` del MCP) propone el token más cercano a un color o una medida escritos a mano. Si no hay ninguno parecido, pide proponer uno nuevo; nunca lo da por bueno. `get_tokens` no cambia; `mcp/data.json` añade el valor de cada token por tema y los pasos de la escala.

## 1.0.0

Primera versión publicada: 18 componentes, 5 patrones, los tokens en `tokens.css` y el MCP
(`robur-ds-mcp`). Desde aquí, cada cambio que afecte a quien consume el sistema queda anotado en
este registro.
