// Revisa un trozo de interfaz (JSX) contra el sistema. No ejecuta el código: lo lee.
// Lo usan el MCP (validate_code), la comprobación de uso (check-usage) y los evals.
// `data` es el contenido de mcp/data.json.
import { numberFormatIssues } from './numbers.mjs'
import { colorHint, pixels, stepHint } from './suggest.mjs'

const RAW = { button: 'Button', input: 'Input o Checkbox', select: 'Select o Chip', textarea: 'Input', dialog: 'Sheet' }
const DESIGN = /^(bg|text|border|rounded|shadow|ring|outline|fill|stroke|duration|ease)-(.+)$/
// Clases que empiezan igual que las de diseño pero son de disposición o de forma, no de aspecto.
const NEUTRAL = {
  text: /^(left|center|right|justify|wrap|nowrap|balance|pretty|ellipsis|clip)$/,
  bg: /^(transparent|current|inherit|none)$/,
  border: /^(\d+|[trblxyse](-\d+)?|dashed|dotted|solid|none|collapse|separate|transparent|current)$/,
  rounded: /^$/,
  shadow: /^none$/,
  ring: /^(\d+|inset|offset-\d+)$/,
  outline: /^(\d+|none|hidden|dashed|dotted|offset-\d+)$/,
  fill: /^(none|current)$/,
  stroke: /^(none|current|\d+)$/,
  duration: /^initial$/,
  ease: /^initial$/,
}
// Piezas que no son de interfaz propia: las de React y las del router. No dibujan nada que el sistema deba cubrir.
const BUILT_IN = ['Fragment', 'StrictMode', 'Suspense', 'BrowserRouter', 'Routes', 'Route', 'Link', 'NavLink', 'Navigate', 'Outlet']
const BLAME = /\b(objetivos?|metas?|fallaste|fallado|fracas\w+|no has (entrenado|cumplido|hecho)|deberías|te falta[n]?)\b|¡/i

// De qué uso es un color a mano, por lo que lleva justo delante: text-[#…], bg-[#…], color: '#…'.
const GROUPS = [
  [/bg-\[$/, 'bg'],
  [/background(?:Color|-color)?\s*:\s*['"]?$/, 'bg'],
  [/border(?:-[trblxyse])?-\[$/, 'border'],
  [/border(?:Color|-color)?\s*:\s*['"]?[^'",;]*$/, 'border'],
  [/(?<![\w-])text-\[$/, 'text'],
  [/(?<![\w-])color\s*:\s*['"]?$/, 'text'],
]
const groupAt = (code, index) => GROUPS.find(([re]) => re.test(code.slice(Math.max(0, index - 40), index)))?.[1]

// Clases que cambian el aspecto de una pieza. En `className` solo va lo que la coloca: márgenes, ancho, alineación.
const LOOKS = /^(p[trblxyse]?|bg|text|border|rounded|shadow|ring|font)(-|$)/

// Clases de medida: su valor entre corchetes tiene un paso equivalente en la escala.
const SPACING = /^-?(p[trblxyse]?|m[trblxyse]?|gap(-[xy])?|space-[xy]|w|h|size|min-w|max-w|min-h|max-h|inset(-[xy])?|top|right|bottom|left|translate-[xy])$/
function scaleHint(cls, data) {
  const m = /^(.+)-\[([^\]]+)\]$/.exec(cls.split(':').pop())
  const px = m && pixels(m[2])
  if (px === undefined || !data.scale) return ''
  const [, prefix] = m
  if (SPACING.test(prefix)) {
    const unit = data.scale.spacing
    const half = Math.round((px / unit) * 2) / 2
    const steps = [Math.floor(half), Math.ceil(half), half].map((n) => ({ name: `${prefix}-${n}`, px: n * unit }))
    return stepHint(Math.abs(px), steps.map((s) => ({ ...s, px: Math.abs(s.px) })))
  }
  if (/^rounded(-[trblse]{1,2})?$/.test(prefix)) {
    const side = prefix.slice(7)
    return stepHint(px, Object.entries(data.scale.radii).map(([name, value]) => ({ name: name.replace('rounded', `rounded${side}`), px: value })))
  }
  if (prefix === 'text') return stepHint(px, data.textStyles.map((t) => ({ name: t.class, px: parseFloat(t.size) })))
  return ''
}

// Una etiqueta cualquiera también puede hacer de control: <div role="button">, o con tabindex y clic. Qué pieza usar en su lugar.
const ROLE = { button: 'Button', checkbox: 'Checkbox', switch: 'Checkbox', tab: 'Tabs', radio: 'Chip', textbox: 'Input', searchbox: 'Input', spinbutton: 'Input', combobox: 'Select', listbox: 'Select', option: 'Select', dialog: 'Sheet' }
const ROLE_NAMES = Object.keys(ROLE).join('|')
// El valor de role: entre comillas, en una expresión o suelto. Dentro de una expresión, una comparación (=== 'button') no cuenta.
const ROLE_VALUE = /(?<![\w-])role\]?\s*=\s*("[^"]*"|'[^']*'|\$?\{(?:[^{}]|\{[^{}]*\})*\}|[\w-]+)/i
const PLAIN = new RegExp(`^["']?(${ROLE_NAMES})["']?$`, 'i')
const QUOTED = new RegExp(`(?<![=!]=\\s*)(["'\`])(${ROLE_NAMES})\\1(?!\\s*[=!]=)`)
const CLICK = /(?<![\w-])(?:onclick|@click|\(click\)|v-on:click)[\w.]*\s*=/i
/** De qué hace una etiqueta que no es un control, o nada. */
function disguise(attributes) {
  const value = ROLE_VALUE.exec(attributes)?.[1] ?? ''
  const role = (PLAIN.exec(value)?.[1] ?? QUOTED.exec(value)?.[2])?.toLowerCase()
  if (role) return `con role="${role}" hace de control: usa ${ROLE[role]}.`
  if (/(?<![\w-])tabindex\]?\s*=/i.test(attributes) && CLICK.test(attributes)) return 'con tabindex y clic hace de botón: usa Button o ListRow.'
}

/** Qué usar en lugar de algo obsoleto y cuándo desaparece. */
const obsolete = (d) => `${d.replacement ? ` Usa ${d.replacement} en su lugar.` : ''} Desaparece en la ${d.removeIn}.`

export function validate(code, data, { level = 'screen' } = {}) {
  const issues = []
  const add = (rule, severity, message, index) =>
    issues.push({ rule, severity, message, line: index === undefined ? undefined : code.slice(0, index).split('\n').length })
  const pieces = { ...data.components, ...data.patterns }

  // 1. Valores a mano.
  // El mensaje propone el token más cercano; si no hay ninguno parecido, pide proponerlo.
  for (const m of code.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    add('no-hex', 'error', `Color a mano ${m[0]}: usa una clase de token (get_tokens).${colorHint(m[0], data.tokens, groupAt(code, m.index))}`, m.index)
  }
  for (const m of code.matchAll(/(?<![\w-])[a-z][\w:-]*-\[[^\]]+\]/g)) {
    add('no-arbitrary', 'error', `Valor arbitrario "${m[0]}": usa una clase de la escala o propón un token.${scaleHint(m[0], data)}`, m.index)
  }
  if (level !== 'component') {
    for (const m of code.matchAll(/style=\{\{/g)) add('no-inline-style', 'error', 'Estilo en línea: usa clases de tokens.', m.index)
  }

  // 2. Clases de diseño que no existen en el sistema.
  for (const literal of code.matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g)) {
    for (const word of literal[2].split(/\s+/)) {
      const cls = word.split(':').pop().split('/')[0]
      const match = DESIGN.exec(cls)
      if (!match || !/^[a-z0-9-]+$/.test(cls)) continue
      const [, prefix, rest] = match
      const side = prefix === 'rounded' ? rest.replace(/^[trblse]{1,2}-/, '') : rest
      if (data.classes.includes(`${prefix}-${side}`) || data.classes.includes(cls) || NEUTRAL[prefix].test(rest)) continue
      add('unknown-class', 'error', `La clase "${cls}" no existe en el sistema. Consulta get_tokens.`, literal.index)
    }
  }

  // 3. Cifras con formato español. También en los componentes: un gráfico enseña cifras.
  for (const { message, index } of numberFormatIssues(code)) add('number-format', 'error', message, index)
  if (level === 'component') return issues

  // 4. Controles dibujados a mano.
  for (const m of code.matchAll(/<(button|input|select|textarea|dialog)[\s>/]/g)) {
    add('no-raw-control', 'error', `<${m[1]}> dibujado a mano: usa ${RAW[m[1]]}.`, m.index)
  }
  for (const m of code.matchAll(/<([a-z][\w-]*)((?:[^>"'`{]|"[^"]*"|'[^']*'|`[^`]*`|\{(?:[^{}]|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})*\})*)>/g)) {
    const fake = !RAW[m[1]] && !m[1].includes('-') && disguise(m[2])
    if (fake) add('no-raw-control', 'error', `<${m[1]}> ${fake}`, m.index)
  }

  // 5. Piezas y props que no existen.
  // Las piezas propias de la app: las definidas en el fichero y las importadas de otro fichero suyo (ruta relativa).
  // Cada una se revisa en su propio fichero.
  const local = new Set([...code.matchAll(/(?:function|const|class)\s+([A-Z]\w*)/g)].map((m) => m[1]))
  for (const m of code.matchAll(/import\s+(?:([A-Z]\w*)|\{([^}]*)\})\s+from\s+['"]\.{1,2}\/[^'"]*['"]/g)) {
    if (m[1]) local.add(m[1])
    for (const name of (m[2] ?? '').split(',')) {
      const alias = name.trim().split(/\s+as\s+/).pop()
      if (/^[A-Z]/.test(alias)) local.add(alias)
    }
  }
  for (const m of code.matchAll(/<([A-Z]\w*)((?:\s+[\w-]+(?:=(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}))?)*)\s*\/?>/g)) {
    const name = m[1]
    // Las expresiones entre llaves se vacían: su contenido no son props.
    const attrs = m[2].replace(/\{(?:[^{}]|\{[^{}]*\})*\}/g, '{}')
    const piece = pieces[name]
    if (!piece) {
      if (!local.has(name) && !BUILT_IN.includes(name)) add('unknown-component', 'error', `<${name}> no existe en el sistema. Mira get_catalog; si falta, proponlo.`, m.index)
      continue
    }
    if (piece.deprecated) add('deprecated-component', 'warning', `${name} está obsoleto.${obsolete(piece.deprecated)}`, m.index)
    for (const attr of attrs.matchAll(/\s([\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|\{))?/g)) {
      const prop = piece.props.find((p) => p.name === attr[1])
      const value = attr[2] ?? attr[3]
      if (!prop) {
        if (!piece.extends && !['key', 'ref'].includes(attr[1])) add('unknown-prop', 'error', `${name} no tiene la prop "${attr[1]}". Props: ${piece.props.map((p) => p.name).join(', ')}.`, m.index)
      } else if (prop.type === 'enum' && value !== undefined && !prop.values.includes(value)) {
        add('invalid-value', 'error', `${name}: ${attr[1]}="${value}" no existe. Valores: ${prop.values.join(', ')}.`, m.index)
      }
      if (prop?.required && prop.type === 'string' && value?.trim() === '') add('empty-name', 'error', `${name}: "${attr[1]}" está vacío y la pieza se queda sin nombre.`, m.index)
      if (attr[1] === 'className' && value) {
        const looks = value.split(/\s+/).filter((cls) => LOOKS.test(cls.split(':').pop()) && !NEUTRAL.text.test(cls.split(':').pop().replace(/^text-/, '')))
        if (looks.length) add('piece-class', 'warning', `${name}: "${looks.join(' ')}" cambia el aspecto de la pieza, y no siempre gana a sus propias clases. Usa una variante o propón una; className es para colocarla.`, m.index)
      }
      if (prop?.deprecated) add('deprecated-prop', 'warning', `${name}: la prop "${attr[1]}" está obsoleta.${obsolete(prop.deprecated)}`, m.index)
      if (prop && value !== undefined && prop.deprecatedValues?.[value]) add('deprecated-value', 'warning', `${name}: ${attr[1]}="${value}" está obsoleto.${obsolete(prop.deprecatedValues[value])}`, m.index)
    }
    for (const prop of piece.props.filter((p) => p.required && p.name !== 'children')) {
      if (!new RegExp(`\\s${prop.name}[=\\s/>]`).test(`${attrs} `) && !/\{\.\.\./.test(attrs)) add('missing-prop', 'error', `A ${name} le falta la prop obligatoria "${prop.name}".`, m.index)
    }
  }

  // Un botón sin texto. Se mira aparte porque el texto va entre las etiquetas, no en una prop.
  for (const m of code.matchAll(/<([A-Z]\w*)((?:\s+[\w-]+(?:=(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}))?)*)\s*(?:\/>|>\s*<\/\1>)/g)) {
    const needsText = pieces[m[1]]?.extends === 'button' && pieces[m[1]].props.some((p) => p.name === 'children' && p.required)
    if (needsText && !/\schildren=/.test(m[2])) add('empty-name', 'error', `${m[1]} no tiene texto: la pieza se queda sin nombre.`, m.index)
  }

  // 6. Reglas de composición que se pueden contar.
  const tags = (name) => [...code.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'g'))].map((m) => m[1])
  const primaries = tags('Button').filter((a) => !/variant=/.test(a) || /variant=["']primary/.test(a)).length
  if (primaries > 1) add('one-primary', 'warning', `Hay ${primaries} botones primary. La regla es uno por pantalla.`)
  const inverse = [...tags('Card'), ...tags('StatCard')].filter((a) => /variant=["']inverse/.test(a)).length
  if (inverse > 1) add('one-inverse', 'warning', `Hay ${inverse} tarjetas inverse. La regla es como mucho una por pantalla.`)

  // 7. Textos: Robur registra, no juzga.
  for (const m of code.matchAll(/>([^<>{}]+)</g)) {
    const found = BLAME.exec(m[1])
    if (found) add('neutral-copy', 'warning', `Texto "${m[1].trim()}": "${found[0]}" suena a meta, a fallo o a exclamación. Robur registra, no juzga.`, m.index)
  }
  for (const m of code.matchAll(/\b(?:title|description|label|hint|error|actionLabel|submitLabel)="([^"]+)"/g)) {
    const found = BLAME.exec(m[1])
    if (found) add('neutral-copy', 'warning', `Texto "${m[1]}": "${found[0]}" suena a meta, a fallo o a exclamación. Robur registra, no juzga.`, m.index)
  }
  return issues
}

export const format = (issues) =>
  issues.length
    ? issues.map((i) => `${i.severity === 'error' ? '✗' : '!'} [${i.rule}]${i.line ? ` línea ${i.line}:` : ''} ${i.message}`).join('\n')
    : '✓ Sin problemas: el código usa solo piezas y clases del sistema.'
