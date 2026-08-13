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

function createPrerenderer(launchOptions) {
  return new Prerenderer({
    staticDir,
    renderer: new PuppeteerRenderer({
      renderAfterDocumentEvent: 'render-event',
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      ...launchOptions,
    }),
  })
}

async function renderWith(prerenderer) {
  await prerenderer.initialize()
  const renderedRoutes = await prerenderer.renderRoutes(PRERENDER_ROUTES)

  await Promise.all(
    renderedRoutes.map(async (renderedRoute) => {
      const outputFile = routeToOutputFile(renderedRoute.route)
      await fs.mkdir(path.dirname(outputFile), { recursive: true })
      await fs.writeFile(outputFile, renderedRoute.html, 'utf8')
    }),
  )

  return renderedRoutes.length
}

let prerenderer = createPrerenderer()

try {
  let count
  try {
    count = await renderWith(prerenderer)
  } catch (error) {
    const isMissingChrome = /Could not find Chrome|Could not find browser/i.test(error.message)
    if (!isMissingChrome) throw error

    // Puppeteer's own downloaded Chrome isn't cached on this machine (e.g. a
    // fresh clone, or `npm install` skipped the download step). Fall back to
    // the system-installed Chrome/Chromium instead of failing the build.
    console.warn('Bundled Chrome not found, falling back to system Chrome install...')
    await prerenderer.destroy()
    prerenderer = createPrerenderer({ launchOptions: { channel: 'chrome' } })
    count = await renderWith(prerenderer)
  }

  console.log(`Prerendered ${count} routes`)
} catch (error) {
  // Prerendering is a progressive SEO enhancement, not a hard requirement: the
  // Vite build already produced a working client-rendered dist/index.html, and
  // vercel.json rewrites every route to it. If Chrome is unavailable in this
  // environment (e.g. a build-cache restore skipped puppeteer's postinstall
  // download, and there's no system Chrome either), skip prerendering instead
  // of failing the whole deployment.
  console.warn('Prerender skipped:', error.message)
  console.warn(
    'Tip: run `npx puppeteer browsers install chrome` to download a local Chrome, or make sure Google Chrome is installed on this machine. Falling back to plain client-rendered output for this build.',
  )
} finally {
  await prerenderer.destroy()
}
