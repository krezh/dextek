const fs = require('node:fs')
const { randomUUID } = require('node:crypto')

const path = 'config/settings.json'
const { TRACEARR_API_KEY, JELLYSEERR_API_KEY } = process.env
if (!TRACEARR_API_KEY || !JELLYSEERR_API_KEY) {
  throw new Error('Missing Tracearr or Seerr API key')
}

let settings = {}
try {
  settings = JSON.parse(fs.readFileSync(path, 'utf8'))
} catch (error) {
  if (error.code !== 'ENOENT') throw new Error('Cannot read existing settings.json')
}
if (!settings || typeof settings !== 'object' || Array.isArray(settings)) {
  throw new Error('Expected a settings object')
}

settings.connection = {
  ...settings.connection,
  statisticsSource: 'tracearr',
  tracearrUrl: 'http://tracearr.default.svc.cluster.local:3000',
  tracearrApiKey: TRACEARR_API_KEY,
  tracearrServerId: '87090ccb-3a0f-4376-b9ff-bf66abc8e242',
  mediaServerType: 'plex',
  plexUrl: 'https://plex.plexuz.xyz',
  seerrUrl: 'http://jellyseerr.downloads.svc.cluster.local',
  seerrPublicUrl: 'https://requests.plexuz.xyz',
  seerrApiKey: JELLYSEERR_API_KEY,
  complete: true,
}

// Seed the wizard defaults once. Later starts only reconcile the connections.
if (!settings.setupComplete) {
  settings.general ??= {}
  if (!settings.general.complete && !settings.general.activeLibraries?.length) {
    settings.general.activeLibraries = ['movies', 'shows', 'music']
  }
  for (const section of ['general', 'rewind', 'dashboard', 'activity', 'history']) {
    settings[section] ??= {}
    settings[section].complete = true
  }
  settings.setupComplete = true
}

const temp = path + '.' + randomUUID() + '.tmp'
fs.writeFileSync(temp, JSON.stringify(settings, null, 2) + '\n', { mode: 0o600, flag: 'wx' })
fs.renameSync(temp, path)
