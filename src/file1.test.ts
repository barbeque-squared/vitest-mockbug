import { describe, expect, it, vi } from 'vitest'
import { File1 } from './file1'
import * as file2 from './file2'
import { Handler } from './handler'

class TestService extends File1 {}

const handle = vi.fn()
const handler: Handler = {
  handle,
}
const service = new TestService(handler)

const mockParseMessage = vi.spyOn(file2, 'parseMessage')

describe('File1', () => {
  it('should do something', async () => {
    // Spy on console.log
    mockParseMessage.mockReturnValueOnce('hello i am from file1.test.ts')

    await service.doSomething()

    expect(mockParseMessage).toHaveBeenCalledExactlyOnceWith({ someDataField: 'someValue' })
    expect(handle).toHaveBeenCalledExactlyOnceWith({ someDataField: 'someValue' })
  })
})
