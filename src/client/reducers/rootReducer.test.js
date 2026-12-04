import { describe, it, expect } from 'vitest'
import reducer from './rootReducer'
import { setEnv } from '../actions/env'

describe('email sign-in settings', () => {
  it.each([
    ['Google only', '1', ''],
    ['email only', '', '1'],
    ['both', '1', '1']
  ])('keeps required sign-in separate from Google availability: %s', (name, google, email) => {
    const state = reducer(undefined, setEnv({ REQUIRE_EMAIL: '1', GOOGLE_SIGN_IN: google, EMAIL_LOGIN: email }, 123))
    expect(state.env.authConfigured).toBe(true)
    expect(state.env.requireEmail).toBe(true)
    expect(state.env.googleOAuthEnabled).toBe(google === '1')
  })
})
