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
  .replace(/&#x2f;/gi, '/')
  .replace(/\\\//g, '/')

const pickLdImg = v => {
  if (!v) return ''
  if (typeof v === 'string') return v
  if (Array.isArray(v)) {
    for (const it of v) {
      const p = pickLdImg(it)
      if (p) return p
    }
    return ''
  }
  if (typeof v === 'object') {
    return pickLdImg(v.url || v.contentUrl || v.thumbnailUrl)
  }
  return ''
}

const getJsonLdImg = html => {
  const re = new RegExp(
    '<script\\b[^>]*type=["\']?application\\/ld\\+json' +
    '["\']?[^>]*>([\\s\\S]*?)<\\/script>',
    'gi'
  )
  let m
  while ((m = re.exec(html))) {
    try {
      const d = JSON.parse(m[1].trim())
      const g = Array.isArray(d['@graph']) ? d['@graph'] : []
      const list = Array.isArray(d) ? d : [d, ...g]
      for (const obj of list) {
        if (!obj || typeof obj !== 'object') continue
        const p = pickLdImg(obj.image || obj.thumbnailUrl)
        if (p) return decEnt(p.trim())
      }
    } catch {}
  }
  return ''
}

const getMetaImg = html => {
  const tags = html.match(/<meta\b[^>]*>/gi) || []
  const keys = [
    'og:image:secure_url',
    'og:image:url',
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
    const k = (a.property || a.name || a.itemprop || '').toLowerCase()
    if (k && a.content && !map[k]) map[k] = a.content.trim()
  }
  for (const k of keys) if (map[k]) return decEnt(map[k])
  if (map.image) return decEnt(map.image)
  const links = html.match(/<link\b[^>]*>/gi) || []
  for (const lt of links) {
    if (!/rel=["']?image_src["']?/i.test(lt)) continue
    const hm = lt.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i)
    const href = hm ? (hm[1] ?? hm[2] ?? hm[3] ?? '') : ''
    if (href) return decEnt(href.trim())
  }
  return getJsonLdImg(html)
}

const UA_LIST = [
  'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  'WhatsApp/2.23.20.0 A',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
    'AppleWebKit/537.36 (KHTML, like Gecko) ' +
    'Chrome/131.0.0.0 Safari/537.36'
]

const fetchAttempt = async (href, ua) => {
  const ac = new AbortController()
  const tm = setTimeout(() => ac.abort(), 2800)
  try {
    const r = await fetch(href, {
      signal: ac.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': ua,
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
        'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8'
      }
    })
    const fin = new URL(r.url || href)
    const ct = r.headers.get('content-type') || ''
    if (!r.ok) {
      return { ok: false, status: r.status, ct, reason: 'http_error' }
    }
    if (isPrivate(fin.hostname)) {
      return { ok: false, status: r.status, ct, reason: 'private_redirect' }
    }
    if (ct && !/html|xml/i.test(ct)) {
      return { ok: false, status: r.status, ct, reason: 'non_html' }
    }
    let html = ''
    let headChecked = false
    if (r.body && r.body.getReader) {
      const rd = r.body.getReader()
      const dec = new TextDecoder()
      while (html.length < 500000) {
        const { done, value } = await rd.read()
        if (done) break
        html += dec.decode(value, { stream: true })
        if (!headChecked && /<\/head>/i.test(html)) {
          headChecked = true
          if (getMetaImg(html)) break
        }
      }
      rd.cancel().catch(() => {})
    } else {
      html = (await r.text()).slice(0, 500000)
    }
    const found = getMetaImg(html)
    if (!found) {
      const cf = /just a moment|cf-chl|cloudflare|attention required/i
        .test(html)
      return {
        ok: false, status: r.status, ct, bytes: html.length,
        reason: cf ? 'challenge' : 'no_meta'
      }
    }
    const imgUrl = new URL(found, fin.href)
    if (!/^https?:$/.test(imgUrl.protocol) || isPrivate(imgUrl.hostname)) {
      return {
        ok: false, status: r.status, ct, bytes: html.length,
        reason: 'bad_img_url'
      }
    }
    if (imgUrl.protocol === 'http:') imgUrl.protocol = 'https:'
    return {
      ok: true, image: imgUrl.href, status: r.status,
      ct, bytes: html.length
    }
  } catch (err) {
    return {
      ok: false,
      reason: err?.name === 'AbortError' ? 'timeout' : 'fetch_err'
    }
  } finally {
    clearTimeout(tm)
  }
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  const qs = new URL(req.url, 'https://localhost').searchParams
  const raw = req.query?.url || qs.get('url') || ''
  const debug = (req.query?.debug || qs.get('debug')) === '1'
  const send = (code, payload, ttl = 300, swr = 1800) => {
    res.setHeader(
      'Cache-Control',
      debug
        ? 'no-store'
        : `public, s-maxage=${ttl}, stale-while-revalidate=${swr}`
    )
    return res.status(code).json(payload)
  }
  let target
  try {
    target = new URL(raw)
  } catch {
    return send(400, { image: null, reason: 'invalid_url' })
  }
  if (!/^https?:$/.test(target.protocol) || isPrivate(target.hostname)) {
    return send(400, { image: null, reason: 'blocked_url' })
  }
  const trace = []
  for (const ua of UA_LIST) {
    const resTry = await fetchAttempt(target.href, ua)
    if (resTry.ok) {
      const body = debug
        ? { image: resTry.image, ua: ua.split('/')[0], ...resTry }
        : { image: resTry.image }
      return send(200, body, 86400, 604800)
    }
    trace.push({ ua: ua.split('/')[0], ...resTry })
    if (resTry.reason === 'private_redirect') break
  }
  return send(200, debug ? { image: null, trace } : { image: null }, 300, 1800)
}
