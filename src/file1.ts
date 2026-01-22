import { Handler } from './handler'
import { parseMessage } from './file2'

export class File1 {
  constructor(protected readonly handler: Handler) {}

  async doSomething(): Promise<void> {
    const message = { someDataField: 'someValue' }
    parseMessage(message)
    await this.handler.handle(message)
  }
}
