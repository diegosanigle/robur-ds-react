---
"@robur-ds/react": patch
---

Corrige `Button`, `Input` y `Select` en casos límite. No tienes que cambiar nada.

- `Button` conserva el foco al pasar a `loading`. Mientras carga sigue sin admitir
  clics ni enviar el formulario.
- `Button` con `type="submit"`: si activas `loading` en `onClick`, el formulario se envía. Antes el
  navegador cancelaba el envío.
- `Input` y `Select`: con `error=""` se vuelve a ver la ayuda.
- `Input` y `Select`: tu `aria-describedby` se suma al mensaje de ayuda o de error, no lo sustituye.
- `Input` y `Select` muestran un solo indicador de foco, no dos.
