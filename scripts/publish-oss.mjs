#!/usr/bin/env node
/**
 * 微羽助手 wefeather-skills 打包与微羽 OSS 清单生成脚本（纯 Node 零外部依赖）
 * - 强制将所有 .md 统一为 LF 换行符（兼容 Windows / macOS）
 * - 生成纯标准 ZIP（UTF-8 + Deflate + CRC32）
 * - 输出 dist/manifest.json（含 SHA256 校验值）与 dist/wefeather-skills-v<version>.zip
 * - 可通过 --sync-bundle 同步拷贝至微羽客户端离线兜底包
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '..')
const skillsRoot = path.join(repoRoot, 'skills')
const distDir = path.join(repoRoot, 'dist')

const args = process.argv.slice(2)
function getArg(flag, fallback) {
  const idx = args.indexOf(flag)
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback
}

const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'))
const version = getArg('--version', pkg.version || '1.1.0')
const baseUrl = getArg('--base-url', 'https://alcdn.wefeather.cn/mcp-skills').replace(/\/+$/, '')
const syncBundleDest = getArg('--sync-bundle', '')

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let k = 0; k < 8; k++) c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[i] = c >>> 0
  }
  return table
})()

function crc32(buffer) {
  let c = 0xffffffff
  for (let i = 0; i < buffer.length; i++) c = CRC32_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function createZipBuffer(entries) {
  const localParts = []
  const centralParts = []
  let offset = 0

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8')
    const rawBuf = entry.content
    const compressedBuf = zlib.deflateRawSync(rawBuf)
    const checksum = crc32(rawBuf)

    const localHeader = Buffer.alloc(30)
    localHeader.writeUInt32LE(0x04034b50, 0)
    localHeader.writeUInt16LE(20, 4)
    localHeader.writeUInt16LE(0x0800, 6)
    localHeader.writeUInt16LE(8, 8)
    localHeader.writeUInt32LE(checksum, 14)
    localHeader.writeUInt32LE(compressedBuf.length, 18)
    localHeader.writeUInt32LE(rawBuf.length, 22)
    localHeader.writeUInt16LE(nameBuf.length, 26)

    localParts.push(localHeader, nameBuf, compressedBuf)

    const centralHeader = Buffer.alloc(46)
    centralHeader.writeUInt32LE(0x02014b50, 0)
    centralHeader.writeUInt16LE(20, 4)
    centralHeader.writeUInt16LE(20, 6)
    centralHeader.writeUInt16LE(0x0800, 8)
    centralHeader.writeUInt16LE(8, 10)
    centralHeader.writeUInt32LE(checksum, 16)
    centralHeader.writeUInt32LE(compressedBuf.length, 20)
    centralHeader.writeUInt32LE(rawBuf.length, 24)
    centralHeader.writeUInt16LE(nameBuf.length, 28)
    centralHeader.writeUInt32LE(offset, 42)

    centralParts.push(centralHeader, nameBuf)
    offset += localHeader.length + nameBuf.length + compressedBuf.length
  }

  const centralDirSize = centralParts.reduce((s, b) => s + b.length, 0)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)
  eocd.writeUInt16LE(entries.length, 8)
  eocd.writeUInt16LE(entries.length, 10)
  eocd.writeUInt32LE(centralDirSize, 12)
  eocd.writeUInt32LE(offset, 16)

  return Buffer.concat([...localParts, ...centralParts, eocd])
}

function collectFiles(dir, prefix = '') {
  const results = []
  for (const name of fs.readdirSync(dir).sort()) {
    const fullPath = path.join(dir, name)
    const relPath = prefix ? `${prefix}/${name}` : name
    const stat = fs.statSync(fullPath)
    if (stat.isDirectory()) {
      results.push(...collectFiles(fullPath, relPath))
    } else if (stat.isFile()) {
      let content = fs.readFileSync(fullPath)
      if (name.toLowerCase().endsWith('.md')) {
        content = Buffer.from(content.toString('utf8').replace(/\r\n/g, '\n'), 'utf8')
      }
      results.push({ name: `skills/${relPath}`, content })
    }
  }
  return results
}

const skillNames = fs
  .readdirSync(skillsRoot)
  .filter((n) => fs.statSync(path.join(skillsRoot, n)).isDirectory() && n.startsWith('wefeather'))
  .sort()

const entries = collectFiles(skillsRoot)
const zipBuf = createZipBuffer(entries)
const sha256 = crypto.createHash('sha256').update(zipBuf).digest('hex')

fs.mkdirSync(distDir, { recursive: true })
const zipFileName = `wefeather-skills-v${version}.zip`
const zipDistPath = path.join(distDir, zipFileName)
fs.writeFileSync(zipDistPath, zipBuf)

const manifest = {
  version,
  minClientVersion: '1.5.0',
  publishedAt: new Date().toISOString(),
  zipUrl: `${baseUrl}/releases/${zipFileName}`,
  sha256,
  skills: skillNames,
}
fs.writeFileSync(path.join(distDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')

if (syncBundleDest) {
  const resolvedDest = path.resolve(repoRoot, syncBundleDest)
  fs.mkdirSync(path.dirname(resolvedDest), { recursive: true })
  fs.writeFileSync(resolvedDest, zipBuf)
  console.log(`Synced offline bundle -> ${resolvedDest}`)
}

console.log(`Built ${zipFileName} (${zipBuf.length} bytes, sha256=${sha256})`)
console.log(`Skills (${skillNames.length}): ${skillNames.join(', ')}`)
console.log(`Manifest zipUrl -> ${manifest.zipUrl}`)
