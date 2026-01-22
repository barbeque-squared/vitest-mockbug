This setup is an extremely simplified version of working production code.
Maybe it can be simplified even further, but this should be small enough to figure out what's wrong.

Basically:
- file1 is some service, which in turn calls a method exported from file2
- the method from file2 does mostly validations, some by itself, for some others it calls yet another method from ExternalPackageMessageValidator
- ExternalPackageMessageValidator is, as the name implies, usually in another package, but to keep this simple, it's just a regular file here

Note the `console.log` in the ExternalPackageMessageValidator, and also take note of the differences between the two vitest configs.
The difference is one runs alphabetical, the other reverse alphabetical.

Maybe we're using mocks/spies in a suboptimal way, but according to the documentation they should be per test-file anyway, even without isolation?
The part I don't get is why running it alphabetically makes it call the real ExternalPackageMessageValidator (because it is very mocked), but reverse alphabetical it works fine?
