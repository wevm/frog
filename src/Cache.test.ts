import { expect, test } from 'vitest'
import * as Cache from './Cache.js'

test('read rejects non-numeric at timestamp and accepts epoch 0', async () => {
  const store = new Map<string, string>()
  const cache: Cache.Cache = {
    async get(key) {
      return store.get(key)
    },
    async set(key, value) {
      store.set(key, value)
    },
  }

  store.set('corrupt', JSON.stringify({ at: 'not-a-number', value: 'stale' }))
  expect(await Cache.read(cache, 'corrupt', Date.now())).toBeUndefined()

  await Cache.write(cache, 'epoch', 'ok', 0)
  expect(await Cache.read(cache, 'epoch', 1000)).toBe('ok')
})
