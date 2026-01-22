export type SpecificString = 'validString' | 'someValue'

// this file is normally an external package
export const ExternalPackageMessageValidator = {
  validate(message: string): message is SpecificString {
    console.log('I should never be called, regardless of the test file sequencing')
    return message === 'validString' || message === 'someValue';
  },
}
