#!/usr/bin/env node
/**
 * sync-linkedin-articles.mjs
 *
 * Maintainability helper for article metadata. NOT a runtime dependency.
 *
 * Usage:
 *   node scripts/sync-linkedin-articles.mjs <url> [url2 ...]
 *   node scripts/sync-linkedin-articles.mjs --from-file urls.txt
 *
 * What it does:
 *   - Fetches each LinkedIn article URL and extracts the <title> and
 *     og:description from the page HTML.
 *   - Prints a ready-to-paste TypeScript article object for each URL.
 *   - Does NOT auto-write to src/data/articles.ts (intentional — review first).
 *
 * Limitations:
 *   - LinkedIn may block or rate-limit automated fetches. If a fetch fails,
 *     the script prints a stub with the URL so you can fill in metadata manually.
 *   - No npm dependencies required — uses built-in fetch (Node 18+).
 */

import { readFileSync } from 'node:fs'

const USAGE = `
Usage:
  node scripts/sync-linkedin-articles.mjs <url> [url2 ...]
  node scripts/sync-linkedin-articles.mjs --from-file urls.txt

Fetches LinkedIn article pages and prints TypeScript article objects
ready to paste into src/data/articles.ts.
`.trim()

/** Extract content from a meta tag by property or name. */
function extractMeta(html, property) {
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${property}["']`, 'i'),
    new RegExp(`<meta[^>]+name=["']${property}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+name=["']${property}["']`, 'i'),
  ]
  for (const re of patterns) {
    const m = html.match(re)
    if (m) return m[1].trim()
  }
  return null
}

/** Extract <title> text. */
function extractTitle(html) {
  const m = html.match(/<title[^>]*>([^<]+)<\/title>/i)
  return m ? m[1].replace(/\s*\|\s*LinkedIn$/, '').trim() : null
}

/** Try to extract a published date from article:published_time or datePublished. */
function extractDate(html) {
  const iso =
    extractMeta(html, 'article:published_time') ??
    extractMeta(html, 'datePublished')
  if (!iso) return null
  const d = new Date(iso)
  return isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10)
}

/** Fetch a URL with a browser-like User-Agent. */
async function fetchPage(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml',
    },
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`)
  return await res.text()
}

/** Build an article object from a URL. */
async function buildArticle(url) {
  try {
    const html = await fetchPage(url)
    const title = extractMeta(html, 'og:title') ?? extractTitle(html) ?? '(title not found)'
    const summary = extractMeta(html, 'og:description') ?? '(description not found)'
    const date = extractDate(html)
    return { title, summary, url, platform: 'LinkedIn', date, readingTime: null }
  } catch (err) {
    console.error(`  ⚠ Failed to fetch ${url}: ${err.message}`)
    return {
      title: '(could not fetch — fill manually)',
      summary: '',
      url,
      platform: 'LinkedIn',
      date: null,
      readingTime: null,
    }
  }
}

/** Format an article object as a TypeScript literal. */
function toTypeScript(article) {
  const dateStr = article.date ? `'${article.date}'` : 'null'
  const rtStr = article.readingTime ? `'${article.readingTime}'` : undefined
  const lines = [
    `  {`,
    `    title: '${article.title.replace(/'/g, "\\'")}',`,
    `    summary:`,
    `      '${article.summary.replace(/'/g, "\\'")}',`,
    `    url: '${article.url}',`,
    `    platform: '${article.platform}',`,
    `    date: ${dateStr},`,
  ]
  if (rtStr) lines.push(`    readingTime: ${rtStr},`)
  lines.push(`  },`)
  return lines.join('\n')
}

// ── Main ──

const args = process.argv.slice(2)

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(USAGE)
  process.exit(0)
}

let urls
if (args[0] === '--from-file') {
  const file = args[1]
  if (!file) {
    console.error('Error: --from-file requires a file path argument.')
    process.exit(1)
  }
  urls = readFileSync(file, 'utf-8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
} else {
  urls = args.filter((a) => a.startsWith('http'))
}

if (urls.length === 0) {
  console.error('No valid URLs provided.')
  process.exit(1)
}

console.log(`Fetching ${urls.length} article(s)...\n`)

const articles = await Promise.all(urls.map(buildArticle))

console.log('\n// ── Paste into src/data/articles.ts ──\n')
for (const a of articles) {
  console.log(toTypeScript(a))
}
