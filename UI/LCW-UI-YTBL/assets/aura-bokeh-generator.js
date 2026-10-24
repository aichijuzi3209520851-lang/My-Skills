#!/usr/bin/env node
/**
 * aura-bokeh-generator.js — 环境光层（散景光球 + 光尘 + 底色）生成器
 * 用法：
 *   node aura-bokeh-generator.js --seed 7 --theme light > aura.txt
 * 参数（可并入主题表 GLASS_TUNING.aura）：
 *   --theme light|dark   --seed N   --w 390 --h 844
 *
 * 设计规格（实证来源见 references/parameters.md §6）：
 *   光尘 4 层：半径 2.2~3%（横轴），纵轴 = 横轴 × ASPECT（圆形修正，P17）
 *   散景盘 4 层：横半径 22~40%（实测 <22% 看不出球、>40% blur 后与背景无差异）
 *               衰减 55% 快收尾 → 可见球边（P2：柔光斑 blur 前后无差异）
 *               部分刻意跨卡片带（y 4~90%）→「卡外锐利/卡内糊开」= 玻璃证据
 *   底色 1 层：放队尾（P16：background-image 首层绘制在最上）
 *   色相莫兰迪化（P3：高饱和大斑 = 糖果彩虹 = 廉价感）
 */

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const args = process.argv.slice(2)
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d }
const seed = parseInt(opt('--seed', '7'), 10)
const theme = opt('--theme', 'light')
const W = parseFloat(opt('--w', '390')), H = parseFloat(opt('--h', '844'))
const rnd = mulberry32(seed)

const ASPECT = W / H          // 圆形修正：纵半径% = 横半径% × ASPECT（P17）
const isDark = theme === 'dark'

// 莫兰迪散景色（浅/深两套；深档 alpha ×0.8 压暗）
const PALETTE = isDark
  ? [[222,112,64],[188,78,124],[84,92,206],[32,96,182]]
  : [[246,158,96],[238,130,128],[116,142,216],[96,168,214]]

const layers = []

// 1) 小白光尘 ×4
for (let i = 0; i < 4; i++) {
  const rx = 2.2 + rnd() * 0.8
  const ry = rx * ASPECT
  const x = 8 + rnd() * 84, y = 10 + rnd() * 80
  const a = isDark ? 0.56 + rnd() * 0.16 : 0.86 + rnd() * 0.12
  const c = isDark ? '255,232,208' : '255,255,255'
  layers.push(`radial-gradient(${rx.toFixed(1)}% ${ry.toFixed(1)}% at ${x.toFixed(0)}% ${y.toFixed(0)}%, rgba(${c},${a.toFixed(2)}) 0%, rgba(${c},${(a*0.78).toFixed(2)}) 58%, rgba(${c},0) 100%)`)
}

// 2) 大散景盘 ×4（角落/边缘布点，部分跨卡片带）
const ANCHORS = [[2,-8],[48,4],[96,48],[16,90]]
for (let i = 0; i < 4; i++) {
  const [ax, ay] = ANCHORS[i]
  const rx = 22 + rnd() * 18          // 22~40%（百分比半径）
  const ry = rx * 0.58                // 盘允许略扁（散景透镜感）
  const [r,g,b] = PALETTE[i]
  const a = (isDark ? 0.42 + rnd()*0.14 : 0.55 + rnd()*0.25) // 快衰减到 55%
  layers.push(`radial-gradient(${rx.toFixed(0)}% ${ry.toFixed(0)}% at ${ax}% ${ay}%, rgba(${r},${g},${b},${a.toFixed(2)}) 0%, rgba(${r},${g},${b},${(a*0.78).toFixed(2)}) 55%, rgba(${r},${g},${b},0) 100%)`)
}

// 3) 底色（队尾）
layers.push(isDark
  ? 'linear-gradient(170deg, #241b2a 0%, #211d36 20%, #1a2039 38%, #141f37 56%, #0f1e30 76%, #091522 100%)'
  : 'linear-gradient(168deg, #e8cdb4 0%, #e6c3bd 18%, #dcc2cd 36%, #c9c4d9 55%, #b9c8dd 74%, #a9c3da 100%)')

console.log(layers.join(',\n').concat('\n'))
console.error(`[aura] theme=${theme} seed=${seed} ASPECT=${ASPECT.toFixed(3)} layers=${layers.length}
提示：底色渐变必须保持队尾；把输出并入主题 aura 字段后跑 references/verification.md 五判据。`)
