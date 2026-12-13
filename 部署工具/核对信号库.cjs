// 在本机核对公开书目，不连接数据库，也不执行要检查的数据文件。
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const dir = path.resolve(process.argv[2] || path.join(__dirname, '../signal-archive'))
const read = file => fs.readFileSync(path.join(dir, file), 'utf8')
const data = read('data.js')
const marker = '/* INSERT-MARKER：新增条目追加在此行之前 */'
assert.equal(data.split(marker).length, 2, '请保留一个新增条目标记')
const articles = JSON.parse(data.split('window.ENTRIES = ')[1].split(marker)[0].trimEnd().replace(/,$/,'') + ']')
const latest = JSON.parse(data.split('window.LATEST_BATCH = ')[1].trim().replace(/;$/,''))
const topics = JSON.parse(read('assets/topics.js').split('const topics=')[1].trim().replace(/;$/,''))
const ids = new Set(), quotes = new Set(), linked = new Set(), tags = new Set()
const counts = [0, 0, 0, 0, 0]
let markings = 0, plain = 0, parallel = 0, procedures = 0
for (const e of articles) {
  assert.match(e.id, /^[a-z0-9][a-z0-9-]{0,95}$/)
  assert(!ids.has(e.id), e.id + ' ID 重复')
  ids.add(e.id)
  assert(e.title && e.org && e.abstract && e.limits && e.tags.length, e.id + ' 缺少书目信息')
  assert.match(e.date, /^\d{4}(-(0[1-9]|1[0-2]))?$/)
  assert(Number.isInteger(e.signal) && e.signal >= 1 && e.signal <= 5, e.id + ' SIG 超出范围')
  counts[e.signal - 1]++
  for (const {url} of [e, ...(e.related_sources || [])]) {
    assert(['http:', 'https:'].includes(new URL(url).protocol), e.id + ' 链接无效')
  }
  assert.deepEqual(e.body.map(p=>p.split('\n')[0]), ['背景','做法','结果','影响'], e.id + ' 摘评标题或顺序不符')
  const lines = []
  for (const section of e.body) {
    const [head,...items] = section.split('\n')
    assert(items.length && items.every(s=>s.trim()), e.id + ' ' + head + ' 缺少内容')
    if (items.length===1) {
      assert(!/^(?:[-•]|\d+\.)\s/.test(items[0]), e.id + ' 单个要点直接成段')
      plain++
    } else if (items.every((s,i)=>s.startsWith((i+1)+'. '))) {
      procedures++
    } else {
      assert(items.every(s=>s.startsWith('- ')), e.id + ' 请区分并列要点和先后步骤')
      parallel++
    }
    for (const item of items) lines.push(item.replace(/^(?:[-•]|\d+\.)\s+/, ''))
  }
  assert(e.highlights.length >= 2, e.id + ' 请标明判断和依据')
  const quote = e.highlights[0]
  assert(!quotes.has(quote) && !/[「」\n]/.test(quote), e.id + ' 短句重复或含多余符号')
  quotes.add(quote)
  const text = lines.join('\n')
  let end = 0
  for (const mark of [...e.highlights].sort((a,b)=>text.indexOf(a)-text.indexOf(b))) {
    assert(mark.trim() && !mark.includes('\n') && text.split(mark).length === 2, e.id + ' 划线需在正文中出现一次')
    assert(text.indexOf(mark)>=end, e.id + ' 划线重叠')
    end = text.indexOf(mark) + mark.length
    markings++
  }
}
assert(new Set(latest.ids).size === latest.ids.length && latest.ids.every(id=>ids.has(id)), '最新批次无效')
for (const t of topics) {
  assert(!tags.has(t.title) && t.q && t.note && t.ask && t.ids.length, t.title + ' 主题说明不完整或重名')
  tags.add(t.title)
  assert(!t.items && !t.quote && new Set(t.ids).size === t.ids.length, t.title + ' 请仅用 ID 串读，不重复维护文章')
  for (const id of t.ids) {
    assert(ids.has(id), t.title + ' 缺少篇目 ' + id)
    linked.add(id)
  }
}
console.log('核对通过', articles.length, '篇，', quotes.size, '条短句，', markings, '处划线')
console.log('摘评', plain, '段正文，', parallel, '组并列要点，', procedures, '组有序步骤')
console.log('最新批次', latest.id, '共', latest.ids.length, '篇，', topics.length, '条主题覆盖', linked.size, '篇')
console.log('SIG 分布', counts.map((count, i)=>(i+1)+' 分 '+count+' 篇').join('，'))
