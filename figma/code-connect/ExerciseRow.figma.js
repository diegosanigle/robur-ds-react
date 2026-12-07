// url=https://www.figma.com/design/lTMwgNScwy7MEq8CaafRGC?node-id=3-161
// source=src/components/ExerciseRow/ExerciseRow.tsx
// component=ExerciseRow
// Generado por scripts/build-code-connect.mjs desde el contrato y figma/library.json. No se edita a mano.
import figma from 'figma'

const instance = figma.selectedInstance
const checkbox = instance.findInstance('Checkbox')
const name = checkbox.getString('label')
const target = checkbox.getString('hint')
const completed = instance.getEnum('completed', { 'false': false, 'true': true })
const children = instance.getSlot('children')

export default {
  example: figma.code`<ExerciseRow${' name="' + name + '"' + (target ? ' target="' + target + '"' : '') + ' completed={' + completed + '}' + ' onCompletedChange={onCompletedChange}'}>
  ${children}
</ExerciseRow>`,
  imports: ['import { ExerciseRow } from "@robur-ds/react"'],
  id: 'ExerciseRow',
  metadata: { nestable: true },
}
