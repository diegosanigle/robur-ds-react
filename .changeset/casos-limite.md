---
"@robur-ds/react": patch
---

Corrige `Button`, `Input` y `Select` en casos límite. No tienes que cambiar nada.

- `Button` conserva el foco al pasar a `loading`. Sigue sin admitir clics ni enviar el formulario.
- `Input` y `Select`: con `error=""` se vuelve a ver la ayuda.
- `Input` y `Select`: tu `aria-describedby` se suma al mensaje de ayuda o de error, no lo sustituye.
- `Input` y `Select` muestran un solo indicador de foco, no dos.
