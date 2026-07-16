import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'

const port = 3123
const server = spawn('node', ['.output/server/index.mjs'], {
  env: { ...process.env, PORT: String(port), NITRO_PORT: String(port) },
  stdio: 'ignore',
})

let html = ''
try {
  for (let attempt = 0; attempt < 30; attempt++) {
    await sleep(500)
    try {
      const response = await fetch(`http://localhost:${port}/`)
      html = await response.text()
      break
    }
    catch {
      // server not ready yet
    }
  }
}
finally {
  server.kill()
}

if (!html) {
  console.error('server did not respond')
  process.exit(1)
}

const markupMatch = html.match(/<h1 class="(_[\w-]+)"/)
const inlineStyleMatch = html.match(/<style>[^<]*\.(_[\w-]+)\s*\{/)

const markupClass = markupMatch && markupMatch[1]
const inlineClass = inlineStyleMatch && inlineStyleMatch[1]

console.log('class in server-rendered markup:', markupClass)
console.log('class in inlined <style>:       ', inlineClass)

if (markupClass !== inlineClass) {
  console.error('\nBUG: inlined CSS does not match the rendered markup — the page is unstyled until external CSS loads')
  process.exit(1)
}

console.log('\nOK: class names match')
