// npm run scenery: redraws public/scenes and public/guides.
// Frame name is scene-light-view, for example charyn-golden-0. Lights are in kit.mjs.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as nature from './nature.mjs'
import * as places from './places.mjs'
import { portrait } from './people.mjs'

const scenes = { ...nature, ...places }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public')

const FRAMES = {
  charyn: ['Charyn Canyon', 'golden-0 day-1 dusk-2 dawn-3'],
  kolsai: ['Lower Kolsai Lake', 'day-0 dawn-1 golden-2'],
  kaindy: ['Drowned spruces of Lake Kaindy', 'day-0 mist-1 dawn-2 golden-0'],
  alpineLake: ['Big Almaty Lake', 'day-0 dawn-1 golden-2'],
  burabay: ['Zhumbaktas rock, Burabay', 'day-0 golden-1 mist-2'],
  bozzhyra: ['White tusks of Bozzhyra', 'golden-0 dusk-1 day-2 night-1'],
  torysh: ['Stone balls of Torysh and Mount Sherkala', 'golden-0 dusk-1 day-2'],
  dunes: ['Singing Dune, Altyn-Emel', 'golden-0 dawn-1 dusk-2'],
  aktau: ['Aktau mountains, Altyn-Emel', 'day-0 golden-1 dusk-2'],
  alatau: ['Ile-Alatau peaks', 'day-0 day-1 golden-2 dawn-1 mist-2'],
  turkistan: ['Mausoleum of Khoja Ahmed Yasawi', 'golden-0 day-1 dusk-2'],
  registan: ['Registan Square, Samarkand', 'day-0 night-1 golden-2 dusk-0'],
  baikonur: ['Launch pad, Baikonur', 'dawn-0 night-1 dusk-2 day-2'],
  yurts: ['Yurts at Lake Song-Kul', 'day-0 golden-1 dusk-2'],
  assy: ['Night sky over the Assy plateau', 'night-0 night-1 dusk-2'],
  pamir: ['Pamir Highway', 'day-0 golden-1 dawn-2'],
  moynaq: ['Ships on the dry bed of the Aral Sea', 'day-0 golden-1 dusk-2'],
  almaty: ['Almaty from Kok-Tobe', 'dusk-0 night-1 golden-2'],
}
const GUIDES = [
  ['timur', 'alatau', 'day', 0, { skin: '#d9a27c', hair: '#2a2326', style: 'crop', jacket: '#d2693f', hat: 'beanie', beard: true }],
  ['aigerim', 'charyn', 'golden', 0, { skin: '#dba784', hair: '#33241f', style: 'long', jacket: '#3f6f5c', hat: 'brim', scarf: '#efe0bd' }],
  ['bakyt', 'yurts', 'day', 0, { skin: '#b9805c', hair: '#5b5552', style: 'crop', jacket: '#34507a', hat: 'kalpak', side: -1 }],
  ['nilufar', 'registan', 'golden', 1, { skin: '#d49c78', hair: '#2a2024', style: 'bun', jacket: '#28938c', inner: '#f3e8d2', glasses: true }],
  ['ruslan', 'bozzhyra', 'dawn', 0, { skin: '#c98f6b', hair: '#3a2a22', style: 'curly', jacket: '#8a4a3a', scarf: '#28b0a6', side: -1, beard: true }],
]

const write = (file, svg) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, svg); total += svg.length }
let total = 0, n = 0
for (const [name, [title, list]] of Object.entries(FRAMES)) for (const frame of list.split(' ')) {
  const [light, view] = frame.split('-')
  write(`${root}/scenes/${name}-${frame}.svg`, scenes[name]({ light, view: +view, seed: 3 + n++ % 9 }).svg(title))
}
write(`${root}/scenes/hero.svg`, scenes.yurts({ light: 'day', view: 0, seed: 3, W: 1900, pad: 260, sunX: .84 }).svg('Yurts by a mountain lake'))
for (const [id, scene, light, view, look] of GUIDES) write(`${root}/guides/${id}.svg`, portrait({ ...look, light }, scenes[scene]({ light, view, seed: 5 }).svg(''), id))
console.log(`${n + 1 + GUIDES.length} pictures, ${(total / 1e6).toFixed(1)} MB`)
