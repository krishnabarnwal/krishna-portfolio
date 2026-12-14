import {defineConfig} from '@playwright/test'

const production = process.env.TEST_PRODUCTION==='1'
const port = production ? 3211 : 3210
const baseURL = process.env.TEST_BASE_URL || 'http://127.0.0.1:'+port
export default defineConfig({
  testDir:'tests/e2e',
  outputDir: production ? 'test-results/prod-runs' : 'test-results/dev-runs',
  timeout:90000,
  // A first dev request can compile a dynamic segment on demand.
  expect:{timeout:production ? 5000 : 20000},
  workers:1,
  use:{baseURL,colorScheme:'dark',trace:'retain-on-failure',launchOptions:{args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1','--proxy-server=http://127.0.0.1:1',],executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined}},
  webServer:process.env.TEST_BASE_URL ? undefined : {
    command:'npm run '+(production?'start':'dev')+' -- --hostname 127.0.0.1 --port '+port,
    url:baseURL,timeout:120000,reuseExistingServer:false
  }
})
