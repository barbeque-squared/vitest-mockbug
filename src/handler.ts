import { Pojo } from './pojo'

export interface Handler {
  handle(pojo: Pojo): Promise<void>
}
