const isPrivate = h => {
  const x = String(h || '').toLowerCase().replace(/^\[|\]$/g, '')
  if (!x || x === 'localhost' || x === '::1') return true
  if (x.endsWith('.local') || x.endsWith('.internal')) return true
  if (!x.includes('.') && !x.includes(':')) return true
  if (/^(0|10|127)\./.test(x)) return true
  if (/^(169\.254|192\.168)\./.test(x)) return true
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(x)) return true
  return /^(fc|fd|fe80:)/i.test(x)
}

const decEnt = s => s
  .replace(/&amp;/gi, '&')
  .replace(/&quot;/gi, '"')
  .replace(/&#39;|&apos;/gi, "'")

const getMetaImg = html => {
  const tags = html.match(/<meta\b[^>]*>/gi) || []
  const keys = [
    'og:image:secure_url',
    'og:image',
    'twitter:image:src',
    'twitter:image'
  ]
  const map = {}
  const re = new RegExp(
    '([a-zA-Z_:][\\w:.-]*)\\s*=\\s*' +
    '(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'=<>`]+))',
    'g'
  )
  for (const tag of tags) {
    const a = {}
    re.lastIndex = 0
    let m
    while ((m = re.exec(tag))) {
      a[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? ''
    }
    const k = (a.property || a.name || '').toLowerCase()
    if (k && a.content && !map[k]) map[k] = a.content.trim()
  }
  for (const k of keys) if (map[k]) return decEnt(map[k])
  return ''
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  const send = (code, img, ttl = 3600, swr = 86400) => {
    res.setHeader(
      'Cache-Control',
      `public, s-maxage=${ttl}, stale-while-revalidate=${swr}`
    )
    return res.status(code).json({ image: img })
  }
  const raw = req.query?.url ||
    new URL(req.url, 'https://localhost').searchParams.get('url') || ''
  let target
  try { target = new URL(raw) } catch { return send(400, null) }
  if (!/^https?:$/.test(target.protocol) || isPrivate(target.hostname)) {
    return send(400, null)
  }
  const ac = new AbortController()
  const tm = setTimeout(() => ac.abort(), 4500)
  try {
    const r = await fetch(target.href, {
      signal: ac.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
          'AppleWebKit/537.36 (KHTML, like Gecko) ' +
          'Chrome/131.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
        'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8'
      }
    })
    const fin = new URL(r.url || target.href)
    if (!r.ok || isPrivate(fin.hostname)) return send(200, null)
    const ct = r.headers.get('content-type') || ''
    if (ct && !/html|xml/i.test(ct)) return send(200, null)
    let html = ''
    if (r.body && r.body.getReader) {
      const rd = r.body.getReader()
      const dec = new TextDecoder()
      while (html.length < 200000) {
        const { done, value } = await rd.read()
        if (done) break
        html += dec.decode(value, { stream: true })
        if (/<\/head>/i.test(html)) break
      }
      rd.cancel().catch(() => {})
    } else {
      html = (await r.text()).slice(0, 200000)
    }
    const found = getMetaImg(html)
    if (!found) return send(200, null)
    const imgUrl = new URL(found, fin.href)
    if (!/^https?:$/.test(imgUrl.protocol) || isPrivate(imgUrl.hostname)) {
      return send(200, null)
    }
    if (imgUrl.protocol === 'http:') imgUrl.protocol = 'https:'
    return send(200, imgUrl.href, 86400, 604800)
  } catch {
    return send(200, null)
  } finally {
    clearTimeout(tm)
  }
}
