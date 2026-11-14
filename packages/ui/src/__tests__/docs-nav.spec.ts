import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

/**
 * 文档导航守卫：docs/components/*.md 每页都必须在 .vitepress sidebar 中可导航。
 * （2026-11-15 起因：Scrollbar 文档页成为孤儿页——sidebar 是手写清单，新增页面易漏）
 */
const docsDir = path.resolve(__dirname, '../../../../docs')
const configPath = path.resolve(docsDir, '.vitepress/config.ts')

describe('docs sidebar 与组件文档页一致性', () => {
  const config = fs.readFileSync(configPath, 'utf-8')

  it('每个组件文档页都在 sidebar 注册', () => {
    const pages = fs
      .readdirSync(path.join(docsDir, 'components'), { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.endsWith('.md'))
      .map((f) => f.name.replace(/\.md$/, ''))
    const orphans = pages.filter((p) => !config.includes(`/components/${p}`))
    expect(orphans).toEqual([])
  })

  it('sidebar 引用的组件文档页都真实存在', () => {
    const refs = [...config.matchAll(/link: '\/components\/([^']+)'/g)].map((m) => m[1])
    const missing = [...new Set(refs)].filter(
      (r) => !fs.existsSync(path.join(docsDir, 'components', `${r}.md`)),
    )
    expect(missing).toEqual([])
  })
})
