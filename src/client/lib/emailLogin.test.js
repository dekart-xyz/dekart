import { describe, expect, it } from 'vitest'
import { localNextPath, emailFromLink } from './emailLogin'

describe('email link navigation', () => {
  it('preserves local destinations and refuses external destinations', () => {
    expect(localNextPath('/device/authorize?device_id=123')).toBe('/device/authorize?device_id=123')
    for (const path of ['https://example.com', '//example.com', '/\n/example.com', '/\\example.com', '', null]) {
      expect(localNextPath(path)).toBe('/')
    }
  })

  it('reads the display email without treating the token as authenticated', () => {
    const payload = btoa(JSON.stringify({ sub: 'alice@company.com' }))
    expect(emailFromLink(`header.${payload}.signature`)).toBe('alice@company.com')
    expect(emailFromLink('broken')).toBe('')
    expect(emailFromLink('')).toBe('')
  })
})
