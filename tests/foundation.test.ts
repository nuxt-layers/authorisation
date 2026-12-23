import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(import.meta.dirname, '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const manifest = JSON.parse(readFileSync(resolve(root, 'capability.json'), 'utf8'))

describe('Authorisation repository foundation', () => {
  it('keeps package and capability manifest identity/version aligned', () => {
    expect(manifest.name).toBe(pkg.name)
    expect(manifest.version).toBe(pkg.version)
    expect(manifest.classification).toBe('foundation')
  })

  it('publishes deliberate root, contracts and capability entry points', () => {
    expect(pkg.exports).toEqual({
      '.': './nuxt.config.ts',
      './contracts': './contracts/index.ts',
      './capability': './capability.json',
      './presentation': './presentation/index.ts',
      './tailwind.css': './tailwind.css',
    })
    // capability.json declares the version 5 target; ./core is declared there and not yet exported.
    expect(manifest.status).toBe('target-contract')
    expect(manifest.publicExports).toEqual(['.', './core', './contracts', './capability', './presentation', './tailwind.css'])
    expect(manifest.publicExports.filter((entry: string) => entry !== './core')).toEqual(Object.keys(pkg.exports))
  })

  it('declares the target contract and its required capabilities, and depends on Clock as its one layer package', () => {
    expect(manifest.provides.map((p: { capability: string, contractVersion: string }) => [p.capability, p.contractVersion])).toEqual([['Authorisation', '5']])
    const required = manifest.requires.filter((r: { optional: boolean }) => !r.optional).map((r: { capability: string }) => r.capability)
    expect(required).toEqual(['Clock', 'Identity', 'ErrorNormalisation', 'UuidGenerator', 'Cryptographic'])
    // Clock is the one layer it depends on as a package: dates and times are Clock's, never reimplemented here.
    expect(Object.keys(pkg.dependencies ?? {}).filter(name => name.startsWith('@nuxt-layers/'))).toEqual(['@nuxt-layers/clock'])
  })

  it('declares the target required ports and leaves the rest optional', () => {
    const required = manifest.ports.filter((p: { optional: boolean }) => !p.optional).map((p: { port: string }) => p.port)
    expect(required).toEqual([
      'AuthorisationDatabase', 'AuthorisationDirectory', 'AuthorisationGovernance', 'AuthorisationClock',
      'AuthorisationIdentifiers', 'AuthorisationIntegrity', 'AuthorisationSecurity', 'AuthorisationServiceAuthority',
    ])
  })

  it('declares every runtime import as a dependency rather than relying on the host', () => {
    expect(pkg.dependencies).toHaveProperty('zod')
    expect(pkg.dependencies).toHaveProperty('@nuxt-layers/clock')
    expect(pkg.peerDependencies).toHaveProperty('nuxt')
  })

  it('runs no install-time scripts, so Git installs pull no devDependencies', () => {
    expect(pkg.scripts).not.toHaveProperty('prepare')
    expect(pkg.scripts).not.toHaveProperty('postinstall')
    expect(pkg.scripts).not.toHaveProperty('install')
  })
})
