import { Pojo } from './pojo'
import { ExternalPackageMessageValidator } from './ExternalPackageMessageValidator'

export function parseMessage(pojo: Pojo): string {
  if (pojo.someDataField.length === 0) {
    throw new Error('Invalid message: empty or no content')
  }

  try {
    if (!ExternalPackageMessageValidator.validate(pojo.someDataField)) {
      throw new Error('Invalid message content')
    }

    return 'the message is valid'
  } catch (error: unknown) {
    throw new Error('Failed to validate message', { cause: error })
  }
}
