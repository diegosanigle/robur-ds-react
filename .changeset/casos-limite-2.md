---
"@robur-ds/react": patch
---

`Button` ya no dice «Guardando…» al cargar, y se corrigen más casos límite.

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
