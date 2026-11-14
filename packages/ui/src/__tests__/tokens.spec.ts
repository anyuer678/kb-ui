import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

/**
 * 主题 token 覆盖守卫：组件使用到的每个 --kb-* token 必须在
 * tokens.css（亮色）或 dark.css（暗色）中定义，否则该主题下裸奔。
 * （2026-11-15 起因：11 个使用中的 token 无定义，靠 fallback 亮色硬编码在暗色下破相）
 */
const srcDir = path.resolve(__dirname, '..')

function extractUsed(): Set<string> {
  const used = new Set<string>()
  const scan = (dir: string) => {
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, f.name)
      if (f.isDirectory()) scan(p)
      else if (/\.(vue|css)$/.test(f.name)) {
        const s = fs.readFileSync(p, 'utf-8')
        for (const m of s.matchAll(/var\((--kb-[a-z0-9-]+)/g)) used.add(m[1])
      }
    }
  }
  scan(path.join(srcDir, 'components'))
  scan(path.join(srcDir, 'styles'))
  return used
}

function extractDefined(): Set<string> {
  const defined = new Set<string>()
  const scan = (dir: string) => {
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, f.name)
      if (f.isFile() && f.name.endsWith('.css')) {
        const s = fs.readFileSync(p, 'utf-8')
        for (const m of s.matchAll(/(--kb-[a-z0-9-]+)\s*:/g)) defined.add(m[1])
      }
    }
  }
  scan(path.join(srcDir, 'styles'))
  return defined
}

describe('主题 token 覆盖守卫', () => {
  const used = extractUsed()
  const defined = extractDefined()

  it('组件与样式使用的 --kb-* token 均已在主题中定义', () => {
    const missing = [...used].filter((t) => !defined.has(t)).sort()
    expect(missing).toEqual([])
  })

  it('梯度渐变等非 var() 引用的间接 token 也在定义集中', () => {
    // 防止有人删掉基础 token 定义
    for (const t of ['--kb-color-primary', '--kb-color-bg', '--kb-color-text-1', '--kb-color-border']) {
      expect(defined.has(t)).toBe(true)
    }
  })
})
