// Local reporting only. Never import this module from the website.
import { readFile, mkdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const dir = join(homedir(), '.config', 'resi-cola', 'phaosdove')
const oauthDir = join(dir, 'report-oauth')
const scopes = ['analytics.readonly', 'webmasters.readonly'].map(s => 'https://www.googleapis.com/auth/' + s)
const endpoints = {
  ga4: 'https://analyticsdata.googleapis.com/v1beta/properties/478312091:runReport',
  gsc: 'https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Aresi-cola.com/searchAnalytics/query',
}

async function request(url, body, headers = {}) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, {
      method: 'POST', headers, body, redirect: 'error', signal: AbortSignal.timeout(30000),
    })
    if (attempt < 2 && [429, 500, 502, 503, 504].includes(response.status)) {
      await new Promise(resolve => setTimeout(resolve, 1000 * 2 ** attempt))
      continue
    }
    const data = await response.json()
    if (!response.ok || data.error) {
      const err = data.error
      const reason = typeof err === 'string' ? err : err?.details?.[0]?.reason || err?.status || err?.errors?.[0]?.reason
      throw new Error('HTTP ' + response.status + ' ' + (reason || 'Google API error'))
    }
    return data
  }
}

async function login(file) {
  const { installed } = JSON.parse(await readFile(file, 'utf8'))
  if (installed?.project_id !== 'resi-cola-workshop-202612' ||
      !installed.client_id?.startsWith('800208913888-') ||
      installed.auth_uri !== 'https://accounts.google.com/o/oauth2/auth' ||
      installed.token_uri !== 'https://oauth2.googleapis.com/token') {
    throw new Error('Select the workshop desktop OAuth client JSON')
  }
  await mkdir(oauthDir, { recursive: true, mode: 0o700 })
  execFileSync('python3', ['-Wignore::FutureWarning', fileURLToPath(new URL('./google-login.py', import.meta.url)), oauthDir], {
    input: JSON.stringify({ installed }), stdio: ['pipe', 'ignore', 'inherit'],
  })
}

async function authorize() {
  const credentials = await readFile(join(oauthDir, 'application_default_credentials.json'), 'utf8')
  const { client_id, client_secret, refresh_token } = JSON.parse(credentials)
  if (!client_id?.startsWith('800208913888-') || !refresh_token || !client_secret) {
    throw new Error('Invalid workshop OAuth credentials')
  }
  const body = new URLSearchParams({ client_id, client_secret, refresh_token,
    grant_type: 'refresh_token', scope: scopes.join(' ') })
  return (await request('https://oauth2.googleapis.com/token', body)).access_token
}

async function main() {
  let [, , source, json] = process.argv
  if (source === '--login') {
    await login(json)
    source = undefined
  }
  if (source && !Object.hasOwn(endpoints, source)) throw new Error('Use ga4 or gsc')
  const token = await authorize()
  if (!token) throw new Error('No access token')
  const day = offset => new Date(Date.now() + 9 * 3600000 - offset * 86400000).toISOString().slice(0, 10)
  const range = { startDate: day(14), endDate: day(1) }
  const defaults = {
    ga4: { dateRanges: [range], dimensions: [{name: 'date'}],
      metrics: ['activeUsers', 'screenPageViews', 'sessions'].map(name => ({name})),
      orderBys: [{dimension: {dimensionName: 'date'}}] },
    gsc: { ...range, dimensions: ['date'], dataState: 'final' },
  }
  for (const name of source ? [source] : Object.keys(endpoints)) {
    try {
      const body = source && json ? JSON.parse(json) : defaults[name]
      const data = await request(endpoints[name], JSON.stringify(body), {
        Authorization: 'Bearer ' + token, 'Content-Type': 'application/json',
      })
      console.log(JSON.stringify({[name]: data}))
    } catch (error) {
      console.error(name, error.message)
      process.exitCode = 1
    }
  }
}
main().catch(error => {
  console.error(error.code === 'ENOENT' ? 'Google reporting credentials missing' : error.message)
  process.exitCode = 1
})
