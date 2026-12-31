import { useEffect, useRef, useState } from 'react'

/**
 * Original crisp pixel-art footer mini-game (2px logical pixel scale).
 * Rendered deterministically on a high-DPI canvas so sprites and hitboxes
 * are always 100% aligned with zero DOM/React desync.
 *
 * Palette: pure black ground (#000000), white ink (#F5F5F6), muted grey (#9D9D9D).
 * Legend: 'W' = white, 'G' = grey shade, 'D' = dim accent.
 */

const PX = 2
const HEIGHT = 116
const GROUND_Y = 98
const PLAYER_X = 64
const JUMP_VY = -375
const GRAVITY = 1220
const BASE_SPEED = 225
const MAX_SPEED = 390

const COLOR_MAP = {
  W: '#f5f5f6',
  G: '#9d9d9d',
  D: '#525252',
}

// Crisp original pixel skateboarder (14x16 logical px -> 28x32 on screen)
const SKATER_PUSH = [
  '.....WWWW.....',
  '....WWWWWW....',
  '....WWGWGG....',
  '.....WWWW.....',
  '...WWWWWWWW...',
  '..WW.WWWW.WW..',
  '..W..WWWW..W..',
  '.....WWWW.....',
  '....WW..WW....',
  '...WW....WW...',
  '...WW....WW...',
  '..WWW....WWW..',
  '.GGGGGGGGGGGG.',
  'WWWWWWWWWWWWWW',
  '..GG......GG..',
  '..DD......DD..',
]

const SKATER_CRUISE = [
  '.....WWWW.....',
  '....WWWWWW....',
  '....WWGWGG....',
  '.....WWWW.....',
  '...WWWWWWWW...',
  '..WW.WWWW.WW..',
  '.....WWWW..W..',
  '.....WWWW.....',
  '....WWW.WW....',
  '...WW...WW....',
  '...WW...WW....',
  '..WWW...WWW...',
  '.GGGGGGGGGGGG.',
  'WWWWWWWWWWWWWW',
  '..DD......DD..',
  '..GG......GG..',
]

const SKATER_AIR = [
  '.....WWWW.....',
  '....WWWWWW....',
  '....WWGWGG....',
  '.....WWWW.....',
  '..WWWWWWWWWW..',
  '.W...WWWW...W.',
  '.....WWWW.....',
  '....WWWWWW....',
  '...WW....WW...',
  '..WWW....WWW..',
  '..GG......GG..',
  '.GGGGGGGGGGGG.',
  'WWWWWWWWWWWWWW',
  '..DD......DD..',
  '..............',
  '..............',
]

const SKATER_FALL = [
  '.....WWWW.....',
  '....WWWWWW....',
  '....GWGWGG....',
  '.....WWWW.....',
  '.WWWWWWWWWWWW.',
  'W...WWWWWW...W',
  '.....WWWW.....',
  '....WW..WW....',
  '...WW....WW...',
  '..GG......GG..',
  '.GG........GG.',
  '.GGGGGGGGGGGG.',
  'WWWWWWWWWWWWWW',
  '..DD......DD..',
  '..............',
  '..............',
]

// Clean, unmistakable designer-street pixel obstacles (each cell = 2px)
const OBSTACLE_SPRITES = {
  cactus: {
    grid: [
      '....WW....',
      '....WW....',
      'WW..WW..WW',
      'WW..WW..WW',
      'WW..WW..WW',
      'WWWWWW..WW',
      '.GWWWWWWW.',
      '....WW.G..',
      '....WW....',
      '....WW....',
      '...GWWG...',
      '..GGGGGG..',
      '..GGGGGG..',
    ],
    hitPadX: 4,
    hitPadTop: 4,
  },
  coffee: {
    grid: [
      '..G..G..',
      '...G..G.',
      '........',
      '.WWWWWW.',
      'GGGGGGGG',
      '.WWWWWW.',
      '.WWWWWWG',
      '.WGGGGW.',
      '.WGGGGW.',
      '.WWWWWW.',
      '..WWWW..',
      '..GGGG..',
    ],
    hitPadX: 3,
    hitPadTop: 6,
  },
  cone: {
    grid: [
      '....WW....',
      '....WW....',
      '...WGGW...',
      '...WWWW...',
      '...WWWW...',
      '..WGGGGW..',
      '..WWWWWW..',
      '..WWWWWW..',
      '.WGGGGGGW.',
      '.WWWWWWWW.',
      'WWWWWWWWWW',
      'GGGGGGGGGG',
    ],
    hitPadX: 4,
    hitPadTop: 4,
  },
  crates: {
    grid: [
      '.WWWWWWWW.',
      'WGGGGGGGGW',
      'WGDWWWWGGW',
      'WGWWDWWGGW',
      'WGGGGGGGGW',
      '.WWWWWWWW.',
      'WWWWWWWWWW',
      'WGGGGGGGGW',
      'WGDWWWWGGW',
      'WGWWDWWGGW',
      'WGGGGGGGGW',
      'GGGGGGGGGG',
    ],
    hitPadX: 3,
    hitPadTop: 3,
  },
  hydrant: {
    grid: [
      '....WW....',
      '...WWWW...',
      '..GGGGGG..',
      '..WWWWWW..',
      '.WWGWWGWW.',
      'WGGWWWWGGW',
      '..WWWWWW..',
      '..WGWWGW..',
      '..WGWWGW..',
      '..WWWWWW..',
      '..GGGGGG..',
      '.WWWWWWWW.',
      'GGGGGGGGGG',
    ],
    hitPadX: 4,
    hitPadTop: 3,
  },
  cat: {
    grid: [
      '..W...W...',
      '..WW.WW...',
      '..WWWWW...',
      '..WGDGW...',
      '..WWWWW..G',
      '..GWWWG..G',
      '.WWWWWW.GG',
      '.WWWWWGGG.',
      '.WWWWWWW..',
      '.WWWWWW...',
      '..WW.WW...',
      '..GG.GG...',
    ],
    hitPadX: 4,
    hitPadTop: 4,
  },
  monitor: {
    grid: [
      '.WWWWWWWWWW.',
      'WGGGGGGGGGGW',
      'WGDDDDDDDDGW',
      'WGDWWDDWWDGW',
      'WGDDDDDDDDGW',
      'WGDDWWWWDDGW',
      'WGDDDDDDDDGW',
      'WGGGGGGGGGGW',
      '.WWWWWWWWWW.',
      '....GGGG....',
      '...WWWWWW...',
      '..GGGGGGGG..',
    ],
    hitPadX: 3,
    hitPadTop: 3,
  },
  plant: {
    grid: [
      '..WW...WW.',
      '.WWWW.WWWW',
      '.WWGWWWWGW',
      '..GWWWWWG.',
      '....WGW...',
      '....WWW...',
      '..GGGGGGG.',
      '..WWWWWWW.',
      '...WWWWW..',
      '...WGGGW..',
      '...WWWWW..',
      '....GGG...',
    ],
    hitPadX: 4,
    hitPadTop: 4,
  },
  bollard: {
    grid: [
      '..WW...WW..',
      '.WWWW.WWWW.',
      '.GGGG.GGGG.',
      '.WWWW.WWWW.',
      '.WWWW.WWWW.',
      '.WGGW.WGGW.',
      '.WWWW.WWWW.',
      '.WWWW.WWWW.',
      '.WGGW.WGGW.',
      '.WWWW.WWWW.',
      'GGGGGGGGGGG',
      'WWWWWWWWWWW',
    ],
    hitPadX: 3,
    hitPadTop: 3,
  },
  bird: {
    grid: [
      '....GG......',
      '...WWWW.....',
      '..WWWWW.....',
      'WWWWGWWWWWW.',
      '.WWWWWGGGGG.',
      '...WWWWWW...',
      '....G..G....',
    ],
    gridAlt: [
      '...WWWW.....',
      '..WWWWW.....',
      '.WWWGWWWWWW.',
      'WWWWWWGGGGG.',
      '.WWGWWWWW...',
      '..GG..GG....',
      '............',
    ],
    floatY: 18, // flies slightly above ground so a clean ollie clears it
    hitPadX: 4,
    hitPadTop: 3,
  },
}

const OBSTACLE_KEYS = Object.keys(OBSTACLE_SPRITES)

// Subtle repeatable night skyline (logical width 640px)
const SKYLINE = [
  { x: 16, w: 32, h: 24 },
  { x: 48, w: 22, h: 42, spire: true },
  { x: 86, w: 38, h: 30, tank: true },
  { x: 146, w: 28, h: 18 },
  { x: 186, w: 30, h: 52, step: true },
  { x: 244, w: 40, h: 26 },
  { x: 304, w: 24, h: 40, spire: true },
  { x: 344, w: 36, h: 22 },
  { x: 404, w: 30, h: 46, step: true },
  { x: 454, w: 28, h: 20 },
  { x: 500, w: 34, h: 36, tank: true },
  { x: 556, w: 24, h: 28 },
  { x: 592, w: 34, h: 18 },
]
const SKY_TILE_W = 640

const CLOUDS = [
  { x: 96, y: 24 },
  { x: 274, y: 18 },
  { x: 472, y: 26 },
]

const STARS = [
  { x: 42, y: 18 },
  { x: 158, y: 12 },
  { x: 222, y: 30 },
  { x: 356, y: 14 },
  { x: 424, y: 28 },
  { x: 540, y: 16 },
  { x: 612, y: 22 },
]

function drawGrid(ctx, grid, x, bottomY, scale = PX) {
  const rows = grid.length
  const startY = Math.round(bottomY - rows * scale)
  const startX = Math.round(x)
  for (let r = 0; r < rows; r += 1) {
    const row = grid[r]
    for (let c = 0; c < row.length; c += 1) {
      const col = COLOR_MAP[row[c]]
      if (!col) continue
      ctx.fillStyle = col
      ctx.fillRect(startX + c * scale, startY + r * scale, scale, scale)
    }
  }
}

function drawStartFlag(ctx, x) {
  const bx = Math.round(x)
  ctx.fillStyle = '#525252'
  ctx.fillRect(bx, GROUND_Y - 24, 2, 24)
  ctx.fillStyle = '#9d9d9d'
  ctx.fillRect(bx + 2, GROUND_Y - 24, 12, 2)
  ctx.fillRect(bx + 2, GROUND_Y - 22, 10, 2)
  ctx.fillRect(bx + 2, GROUND_Y - 20, 8, 2)
  ctx.fillRect(bx + 2, GROUND_Y - 18, 12, 2)
}

function drawSkyline(ctx, offsetX, viewW, timeSec) {
  const startTile = Math.floor(-offsetX / SKY_TILE_W) * SKY_TILE_W

  for (let tx = startTile - SKY_TILE_W; tx < viewW + SKY_TILE_W; tx += SKY_TILE_W) {
    const base = Math.round(tx + offsetX)

    // Twinkling 1px stars
    for (let i = 0; i < STARS.length; i += 1) {
      const st = STARS[i]
      const pulse = Math.sin(timeSec * 2 + i * 1.7)
      ctx.fillStyle = pulse > 0.35 ? 'rgba(245,245,246,0.45)' : 'rgba(157,157,157,0.18)'
      ctx.fillRect(base + st.x, st.y, 2, 2)
    }

    // Pixel stepped clouds
    ctx.strokeStyle = 'rgba(157, 157, 157, 0.2)'
    ctx.lineWidth = 1
    for (const c of CLOUDS) {
      const cx = base + c.x + 0.5
      const cy = c.y + 0.5
      ctx.beginPath()
      ctx.moveTo(cx, cy + 6)
      ctx.lineTo(cx, cy + 3)
      ctx.lineTo(cx + 6, cy + 3)
      ctx.lineTo(cx + 6, cy)
      ctx.lineTo(cx + 18, cy)
      ctx.lineTo(cx + 18, cy + 3)
      ctx.lineTo(cx + 26, cy + 3)
      ctx.lineTo(cx + 26, cy + 6)
      ctx.closePath()
      ctx.stroke()
    }

    // Minimal crisp building outlines
    ctx.strokeStyle = 'rgba(157, 157, 157, 0.24)'
    for (const b of SKYLINE) {
      const bx = base + b.x + 0.5
      const by = GROUND_Y - b.h + 0.5
      ctx.beginPath()
      ctx.moveTo(bx, GROUND_Y)
      ctx.lineTo(bx, by)
      if (b.step) {
        const inset = 6
        ctx.lineTo(bx + inset, by)
        ctx.lineTo(bx + inset, by - 8)
        ctx.lineTo(bx + b.w - inset, by - 8)
        ctx.lineTo(bx + b.w - inset, by)
      }
      ctx.lineTo(bx + b.w, by)
      ctx.lineTo(bx + b.w, GROUND_Y)
      ctx.stroke()

      if (b.spire) {
        const sx = base + b.x + Math.floor(b.w / 2) + 0.5
        ctx.beginPath()
        ctx.moveTo(sx, by)
        ctx.lineTo(sx, by - 10)
        ctx.stroke()
      }
      if (b.tank) {
        const tx2 = base + b.x + 8 + 0.5
        ctx.strokeRect(tx2, by - 8, 12, 5)
        ctx.beginPath()
        ctx.moveTo(tx2 + 2, by - 3)
        ctx.lineTo(tx2 + 2, by)
        ctx.moveTo(tx2 + 10, by - 3)
        ctx.lineTo(tx2 + 10, by)
        ctx.stroke()
      }

      // Subtle lit pixel windows on taller buildings
      if (b.h >= 30) {
        ctx.fillStyle = 'rgba(157, 157, 157, 0.22)'
        for (let wy = GROUND_Y - b.h + 8; wy < GROUND_Y - 12; wy += 8) {
          ctx.fillRect(base + b.x + 6, wy, 2, 3)
          if (b.w >= 28) ctx.fillRect(base + b.x + b.w - 9, wy, 2, 3)
        }
      }
    }

    // Minimal ambient streetlamps between building clusters
    ctx.fillStyle = 'rgba(157, 157, 157, 0.32)'
    for (const lx of [78, 290, 488]) {
      const px = base + lx
      ctx.fillRect(px, GROUND_Y - 22, 1, 22)
      ctx.fillRect(px, GROUND_Y - 22, 5, 1)
      ctx.fillStyle = 'rgba(245, 245, 246, 0.5)'
      ctx.fillRect(px + 4, GROUND_Y - 21, 2, 1)
      ctx.fillStyle = 'rgba(157, 157, 157, 0.32)'
    }
  }
}

export default function FooterBikeGame() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const visibleRef = useRef(false)

  const stateRef = useRef({
    mode: 'idle', // idle | playing | over
    y: 0, // negative = airborne
    vy: 0,
    scroll: 0,
    speed: BASE_SPEED,
    score: 0,
    spawnTimer: 1.15,
    obstacles: [], // { kind, x }
    lastKind: '',
    dust: [], // { x, y, vx, vy, life }
    animTick: 0,
    hitPause: 0,
    lastTime: 0,
    timeSec: 0,
  })

  const [uiMode, setUiMode] = useState('idle')
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => {
    try {
      return Number(window.localStorage.getItem('ap_footer_best') || 0)
    } catch {
      return 0
    }
  })

  const spawnDust = (x, count) => {
    const s = stateRef.current
    for (let i = 0; i < count; i += 1) {
      s.dust.push({
        x: x + Math.random() * 14,
        y: GROUND_Y - 2,
        vx: -40 - Math.random() * 55,
        vy: -25 - Math.random() * 45,
        life: 0.25 + Math.random() * 0.2,
      })
    }
  }

  const triggerAction = () => {
    const s = stateRef.current
    if (s.mode === 'idle' || s.mode === 'over') {
      if (s.mode === 'over' && s.hitPause > 0) return
      s.mode = 'playing'
      s.y = 0
      s.vy = JUMP_VY * 0.92
      s.scroll = 0
      s.speed = BASE_SPEED
      s.score = 0
      s.spawnTimer = 1.05
      s.obstacles = []
      s.dust = []
      spawnDust(PLAYER_X + 6, 5)
      setScore(0)
      setUiMode('playing')
      return
    }
    if (s.mode === 'playing' && s.y >= -2) {
      s.vy = JUMP_VY
      spawnDust(PLAYER_X + 6, 4)
    }
  }

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    let rafId = null
    let viewW = 960

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      viewW = Math.max(320, Math.floor(rect.width))
      canvas.width = Math.floor(viewW * dpr)
      canvas.height = Math.floor(HEIGHT * dpr)
      canvas.style.width = `${viewW}px`
      canvas.style.height = `${HEIGHT}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
    }

    const render = () => {
      const s = stateRef.current
      ctx.clearRect(0, 0, viewW, HEIGHT)

      // Skyline + stars + clouds (slow parallax)
      drawSkyline(ctx, -((s.scroll * 0.2) % SKY_TILE_W), viewW, s.timeSec)

      // Ground baseline + sparse dipped curb ticks + moving asphalt speckles
      ctx.fillStyle = '#f5f5f6'
      ctx.fillRect(0, GROUND_Y, viewW, 1)

      const groundOffset = -(s.scroll % 240)
      for (let gx = groundOffset - 240; gx < viewW + 240; gx += 240) {
        const bx = Math.round(gx)
        // subtle street pebble marks
        ctx.fillStyle = '#9d9d9d'
        ctx.fillRect(bx + 18, GROUND_Y + 5, 6, 1)
        ctx.fillRect(bx + 68, GROUND_Y + 8, 4, 1)
        ctx.fillRect(bx + 118, GROUND_Y + 6, 8, 1)
        ctx.fillRect(bx + 164, GROUND_Y + 9, 4, 1)
        ctx.fillRect(bx + 206, GROUND_Y + 5, 6, 1)
        // crisp curb dip cutout
        ctx.fillStyle = '#000000'
        ctx.fillRect(bx + 90, GROUND_Y, 12, 1)
        ctx.fillStyle = '#f5f5f6'
        ctx.fillRect(bx + 91, GROUND_Y + 1, 10, 1)
      }

      // Start flag scrolls off cleanly after launch
      const flagX = PLAYER_X + 52 - s.scroll
      if (flagX > -20) {
        drawStartFlag(ctx, flagX)
      }

      // Dust puffs
      for (const p of s.dust) {
        ctx.fillStyle = `rgba(157, 157, 157, ${Math.max(0, p.life * 2).toFixed(2)})`
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2)
      }

      // Obstacles (supports 2-frame flying sprites like bird)
      for (const ob of s.obstacles) {
        const spec = OBSTACLE_SPRITES[ob.kind]
        const grid =
          spec.gridAlt && Math.floor(s.timeSec * 8) % 2 === 1 ? spec.gridAlt : spec.grid
        const bottomY = GROUND_Y - (spec.floatY || 0)
        drawGrid(ctx, grid, ob.x, bottomY, PX)
      }

      // Player sprite selection
      let sprite = SKATER_CRUISE
      if (s.mode === 'over') {
        sprite = SKATER_FALL
      } else if (s.y < -4) {
        sprite = SKATER_AIR
      } else if (s.mode === 'playing' && Math.floor(s.animTick) % 2 === 0) {
        sprite = SKATER_PUSH
      }
      drawGrid(ctx, sprite, PLAYER_X, GROUND_Y + s.y, PX)

      // Clean left & right black edge fade masks (kept below HUD text layer)
      const leftFade = ctx.createLinearGradient(0, 0, 28, 0)
      leftFade.addColorStop(0, '#000000')
      leftFade.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = leftFade
      ctx.fillRect(0, 0, 28, HEIGHT)

      const rightFade = ctx.createLinearGradient(viewW - 28, 0, viewW, 0)
      rightFade.addColorStop(0, 'rgba(0,0,0,0)')
      rightFade.addColorStop(1, '#000000')
      ctx.fillStyle = rightFade
      ctx.fillRect(viewW - 28, 0, 28, HEIGHT)
    }

    const tick = (now) => {
      const s = stateRef.current
      if (!s.lastTime) s.lastTime = now
      const dt = Math.min(0.05, (now - s.lastTime) / 1000)
      s.lastTime = now
      s.timeSec += dt

      if (s.hitPause > 0) {
        s.hitPause = Math.max(0, s.hitPause - dt)
      }

      if (!reduceMotion && (visibleRef.current || s.mode === 'playing')) {
        // Update dust particles
        const liveDust = []
        for (const p of s.dust) {
          p.x += p.vx * dt
          p.y += p.vy * dt
          p.vy += 120 * dt
          p.life -= dt
          if (p.life > 0) liveDust.push(p)
        }
        s.dust = liveDust

        if (s.mode === 'playing') {
          s.scroll += s.speed * dt
          s.speed = Math.min(MAX_SPEED, s.speed + dt * 6)
          s.animTick += dt * 7

          // Jump & landing physics
          const wasAirborne = s.y < -2
          s.vy += GRAVITY * dt
          s.y += s.vy * dt
          if (s.y >= 0) {
            s.y = 0
            s.vy = 0
            if (wasAirborne) spawnDust(PLAYER_X + 6, 4)
          }

          // Score
          s.score += dt * 15
          const rounded = Math.floor(s.score)
          setScore((prev) => (prev === rounded ? prev : rounded))

          // Fair obstacle spacing (never repeats same object twice in a row)
          s.spawnTimer -= dt
          if (s.spawnTimer <= 0) {
            const last = s.obstacles[s.obstacles.length - 1]
            const minGapPx = Math.max(220, s.speed * 0.92)
            if (!last || viewW - last.x >= minGapPx) {
              const pool = OBSTACLE_KEYS.filter((k) => k !== s.lastKind)
              const kind = pool[Math.floor(Math.random() * pool.length)]
              s.lastKind = kind
              s.obstacles.push({ kind, x: viewW + 24 })
              s.spawnTimer = 0.85 + Math.random() * 0.75
            }
          }

          // Forgiving hitbox matching sprite geometry cleanly
          const pLeft = PLAYER_X + 6
          const pRight = PLAYER_X + SKATER_CRUISE[0].length * PX - 6
          const pBottom = GROUND_Y + s.y - 2

          const kept = []
          for (const ob of s.obstacles) {
            ob.x -= s.speed * dt
            const spec = OBSTACLE_SPRITES[ob.kind]
            const obW = spec.grid[0].length * PX
            const obH = spec.grid.length * PX
            const obBottom = GROUND_Y - (spec.floatY || 0)

            const oLeft = ob.x + spec.hitPadX
            const oRight = ob.x + obW - spec.hitPadX
            const oTop = obBottom - obH + spec.hitPadTop

            if (pRight > oLeft && pLeft < oRight && pBottom > oTop) {
              // Step obstacle slightly clear so rider never looks awkwardly fused inside it
              ob.x = pRight - spec.hitPadX + 1
              s.mode = 'over'
              s.hitPause = 0.35
              spawnDust(PLAYER_X + 12, 8)
              setUiMode('over')
              setBest((prevBest) => {
                const nb = Math.max(prevBest, rounded)
                try {
                  window.localStorage.setItem('ap_footer_best', String(nb))
                } catch {}
                return nb
              })
            }
            if (ob.x + obW > -32) kept.push(ob)
          }
          s.obstacles = kept
        }
      }

      render()
      if (!reduceMotion) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting)
      },
      { threshold: 0.1 },
    )
    io.observe(wrap)

    resize()
    render()
    if (!reduceMotion) {
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('resize', resize)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', resize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== 'Space') return
      const active = document.activeElement
      const tag = active?.tagName
      if (
        active === wrapRef.current ||
        active?.getAttribute?.('role') === 'button' ||
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        tag === 'A' ||
        active?.isContentEditable
      ) {
        return
      }
      if (document.querySelector('[role="dialog"]')) return
      if (!visibleRef.current && stateRef.current.mode !== 'playing') return
      e.preventDefault()
      triggerAction()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const formattedScore = String(score).padStart(5, '0')
  const formattedBest = String(best).padStart(5, '0')

  return (
    <div
      ref={wrapRef}
      className="chf-ride-wrap"
      onClick={triggerAction}
      role="button"
      tabIndex={0}
      aria-label="Interactive pixel skateboard game. Press Space or click to jump."
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.code === 'Space') {
          e.preventDefault()
          triggerAction()
        }
      }}
    >
      <div className="chf-ride-hud">
        <div className="chf-ride-hint">
          {uiMode === 'idle' && (
            <span className="chf-play-pill">Click to play game</span>
          )}
          {uiMode === 'over' && (
            <span className="chf-play-pill is-over">
              <span className="chf-ride-over">Game over</span>
              <span>· Click to retry</span>
            </span>
          )}
        </div>

        <div
          className={`chf-ride-score ${uiMode !== 'idle' || best > 0 ? 'is-visible' : ''}`}
          aria-live="polite"
        >
          {best > 0 && <span className="chf-ride-best">HI {formattedBest}</span>}
          <span>{formattedScore}</span>
        </div>
      </div>

      <canvas ref={canvasRef} className="chf-ride-canvas" />
    </div>
  )
}
