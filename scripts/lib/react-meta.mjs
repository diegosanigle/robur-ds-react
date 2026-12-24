// Lee de un componente de React lo que su contrato describe: sus props propias, con sus tipos.
import { parse } from 'react-docgen'

const TYPES = { boolean: 'boolean', string: 'string', number: 'number', ReactNode: 'node', signature: 'function', Array: 'array' }
const literal = (text) => JSON.parse(text.replace(/^'(.*)'$/, '"$1"'))

/** Las props propias del componente, leídas del código con react-docgen. */
export function propsFromCode(name, code) {
  const doc = parse(code, { filename: `${name}.tsx` }).find((d) => d.displayName === name)
  if (!doc) throw new Error(`no se encuentra el componente ${name} en ${name}.tsx`)
  return Object.entries(doc.props ?? {})
    .filter(([, prop]) => prop.tsType) // sin tipo propio = heredada del elemento nativo
    .map(([propName, { tsType, required, defaultValue, description }]) => {
      const isEnum = tsType.name === 'union' && tsType.elements.every((e) => e.name === 'literal')
      const prop = { name: propName, type: isEnum ? 'enum' : TYPES[tsType.name] ?? tsType.name }
      if (isEnum) prop.values = tsType.elements.map((e) => literal(e.value))
      if (required) prop.required = true
      if (defaultValue) prop.default = literal(defaultValue.value)
      return { prop, description }
    })
}
