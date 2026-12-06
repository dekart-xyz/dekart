import { beforeEach, expect, it, vi } from 'vitest'

beforeEach(() => {
  vi.resetModules()
  window.sessionStorage.clear()
})

it('clears the previous identity before persisting pending work in an initially empty tab', async () => {
  const storage = await import('./sessionStorage')
  storage.updateSessionStorage('preferredWorkspaceId', 'previous-workspace')
  storage.updateSessionStorage('lastOpenedDialog', { connectionType: 1 })

  const reset = storage.default()
  expect(reset.current.preferredWorkspaceId).toBe('')
  expect(reset.current.lastOpenedDialog).toBeNull()
  expect(window.sessionStorage.getItem('dekart-session-storage-v1')).toBeNull()

  storage.updateSessionStorage('pendingDeviceAuthorization', 'next-device')
  const persisted = JSON.parse(window.sessionStorage.getItem('dekart-session-storage-v1'))
  expect(persisted.preferredWorkspaceId).toBe('')
  expect(persisted.lastOpenedDialog).toBeNull()
  expect(persisted.pendingDeviceAuthorization).toBe('next-device')
})
