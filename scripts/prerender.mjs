import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import Prerenderer from '@prerenderer/prerenderer'
import PuppeteerRenderer from '@prerenderer/renderer-puppeteer'
import { PRERENDER_ROUTES } from '../src/data/seoPages.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const staticDir = path.join(__dirname, '../dist')

function routeToOutputFile(route) {
  if (route === '/') return path.join(staticDir, 'index.html')
  const normalized = route.replace(/^\//, '').replace(/\/$/, '')
  return path.join(staticDir, normalized, 'index.html')
}

const prerenderer = new Prerenderer({
  staticDir,
  renderer: new PuppeteerRenderer({
    renderAfterDocumentEvent: 'render-event',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  }),
})

try {
  await prerenderer.initialize()
  const renderedRoutes = await prerenderer.renderRoutes(PRERENDER_ROUTES)

  await Promise.all(
    renderedRoutes.map(async (renderedRoute) => {
      const outputFile = routeToOutputFile(renderedRoute.route)
      await fs.mkdir(path.dirname(outputFile), { recursive: true })
      await fs.writeFile(outputFile, renderedRoute.html, 'utf8')
    }),
  )

  console.log(`Prerendered ${renderedRoutes.length} routes`)
} catch (error) {
  console.error('Prerender failed:', error.message)
  process.exit(1)
} finally {
  await prerenderer.destroy()
}
