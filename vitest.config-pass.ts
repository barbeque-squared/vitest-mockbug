import { defineConfig } from 'vitest/config'
import { BaseSequencer, TestSpecification } from 'vitest/node'

class ReverseAlphabeticSequencer extends BaseSequencer {
  sort(files: TestSpecification[]): Promise<TestSpecification[]> {
    return Promise.resolve(files.toSorted((a, b) => b.moduleId.localeCompare(a.moduleId)))
  }
}

export default defineConfig({
  test: {
    isolate: false,
    clearMocks: true,
    unstubGlobals: true,
    // by default vitest runs multithreaded and in a somewhat random order
    // this forces the problematic combination
    maxWorkers: 1,
    sequence: {
      sequencer: ReverseAlphabeticSequencer,
    }
  },
})
