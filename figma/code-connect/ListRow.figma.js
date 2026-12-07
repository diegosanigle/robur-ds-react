// url=https://www.figma.com/design/lTMwgNScwy7MEq8CaafRGC?node-id=46-279
// source=src/components/ListRow/ListRow.tsx
// component=ListRow
// Generado por scripts/build-code-connect.mjs desde el contrato y figma/library.json. No se edita a mano.
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const detail = instance.getString('detail')
const value = instance.getString('value')
const onSelect = instance.getEnum('onSelect', { 'false': false, 'true': true })
const children = instance.getSlot('children')

export default {
  example: figma.code`<ListRow${' title="' + title + '"' + (detail ? ' detail="' + detail + '"' : '') + (value ? ' value="' + value + '"' : '') + (onSelect ? ' onSelect={onSelect}' : '')}>
  ${children}
</ListRow>`,
  imports: ['import { ListRow } from "@robur-ds/react"'],
  id: 'ListRow',
  metadata: { nestable: true },
}
