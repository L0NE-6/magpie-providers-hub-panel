import { test } from 'node:test'
import assert from 'node:assert/strict'
import { oauthCallbackConfig, oauthCallbackUrl } from '../src/shared.mjs'

test('oauthCallbackBaseUrl 让回调地址变成对外地址', () => {
  const c = oauthCallbackConfig({ oauthCallbackPort: 0, oauthCallbackBindHost: '0.0.0.0',
                                   oauthCallbackBaseUrl: 'https://box.example:8443' })
  assert.equal(c.bindHost, '0.0.0.0')
  assert.equal(oauthCallbackUrl(c, 51234, '/login'), 'https://box.example:8443/login')
})
