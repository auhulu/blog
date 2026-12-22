import { writeFile } from 'node:fs/promises'

const now = new Date()
const title = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Tokyo',
}).format(now).replaceAll('-', '')

const path = `content/posts/${title}.md`
await writeFile(path, `+++
title = '${title}'
date = ${now.toISOString()}
draft = false
+++

`, { flag: 'wx' })
console.log(path)
