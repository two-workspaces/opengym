import { hashPassword, passwordProblem } from './password.js'
import { randomBytes } from 'node:crypto'
import { existsSync, writeFileSync, renameSync, readdirSync } from 'node:fs'
import { createServer } from 'node:http'

async function setup() {
  const pw = process.env.ADMIN_PASSWORD || ''
  if (pw.length < 16 || passwordProblem(pw, 'admin')) throw Error('Set ADMIN_PASSWORD to a strong password of at least 16 characters.')
  if (!process.env.RP_ID || process.env.ORIGIN !== 'https://' + process.env.RP_ID) throw Error('Check ORIGIN and RP_ID against your public domain.')
  const file = '/data/db.json'
  if (existsSync(file)) return
  if (readdirSync('/data').some(x => !['lost+found','.seed'].includes(x))) throw Error('Restore db.json from backup before restarting.')
  const created = new Date().toISOString()
  const owner = {id: randomBytes(12).toString('base64url'), name:'admin', created,
    admin:true, owner:true, pw:{h:await hashPassword(pw), set:created}}
  writeFileSync('/data/.seed', JSON.stringify({users:[owner], creds:[], subs:[], invites:[]}), {mode:0o600})
  renameSync('/data/.seed', file)
}

setup().catch(err => {
  console.error('[railway]', err.message)
  createServer((req,res) => {
    res.setHeader('Content-Type','text/plain; charset=utf-8')
    res.end('openGym setup: check the API service logs, ADMIN_PASSWORD and public domain, then redeploy.')
  }).listen(3000)
})
