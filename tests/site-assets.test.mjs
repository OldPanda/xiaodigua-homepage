import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import test from 'node:test'

const output = new URL('../.vitepress/dist/', import.meta.url)
const home = readFileSync(new URL('index.html', output), 'utf8')

test('the homepage favicon resolves to a built file', () => {
  const path = home.match(/<link\b[^>]*\brel="icon"[^>]*\bhref="(\/[^"?#]+)"/)?.[1]
  assert.ok(path, 'expected a root-relative favicon URL')
  assert.ok(statSync(new URL(path.slice(1), output), { throwIfNoEntry: false })?.isFile(), path)
})

test('the navigation logo resolves to a built file', () => {
  const path = home.match(/<img\b[^>]*\bclass="[^"]*\bVPImage logo\b[^"]*"[^>]*\bsrc="(\/[^"?#]+)"/)?.[1]
  assert.ok(path, 'expected a root-relative navigation logo URL')
  assert.ok(statSync(new URL(path.slice(1), output), { throwIfNoEntry: false })?.isFile(), path)
})
