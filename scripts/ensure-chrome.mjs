import { execSync } from 'child_process'

// Some CI/deploy providers (e.g. Vercel) restore `node_modules` from a build
// cache when the lockfile is unchanged, which skips npm's normal postinstall
// download of Puppeteer's bundled Chrome. Re-running the install here on every
// `npm install`/`npm ci` keeps the prerender build step (scripts/prerender.mjs)
// working without relying on that cache behavior.
//
// This is best-effort: it must never fail the overall install, since the site
// still builds and runs fine without a prerendered Chrome (see prerender.mjs).
try {
  execSync('npx --yes puppeteer browsers install chrome', {
    stdio: 'inherit',
    timeout: 120_000,
  })
} catch (error) {
  console.warn('Skipping Chrome pre-install:', error.message)
}
