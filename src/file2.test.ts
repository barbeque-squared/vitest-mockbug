import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ExternalPackageMessageValidator, SpecificString } from './ExternalPackageMessageValidator'
import { parseMessage } from './file2'

vi.mock(/*import(*/'./ExternalPackageMessageValidator'/*)*/, () => ({
  ExternalPackageMessageValidator: {
    validate: vi.fn(),
  },
}))

const mockValidator = vi.mocked(ExternalPackageMessageValidator)

describe('parseMessage', () => {
  beforeEach(() => {
    // Default to invalid for most tests
    mockValidator.validate.mockReturnValue(false)
  })

  it('should throw error when message content is empty', () => {
    expect(() => parseMessage({ someDataField: '' }))
      .toThrow('Invalid message: empty or no content')
  })

  it('should throw error when the message is correct but the validation failed', () => {
    expect(() => parseMessage({ someDataField: 'i am not one of the SpecificStrings' }))
      .toThrow('Failed to validate message')
  })

  it('should return parsed message when content is valid JSON and validation passes', () => {
    mockValidator.validate.mockReturnValue(true)

    const result = parseMessage({ someDataField: 'i am not a SpecificString but the thing that checks me should be mocked anyway'})

    expect(result).toEqual('the message is valid')
  })
})
