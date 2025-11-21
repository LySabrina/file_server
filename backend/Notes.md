> This is notes I learned while working.

jsconfig.json

- Depending on where this json file is, it will indicate that the directory is the root of a JS Project.
- Purpose: configure the JS language in Vscode. (ex. baseURL: base directory to resolve non-relative module names)

tsconfig.json

- Similar to jsconfig.json

"Everything is a file"

- In UNIX, everything is a file. Even directories are called files.

# Webpack

Webpack essentially helps us bundle modules (aka files).

> What does it mean to bundle files?
> Imagine you have 30 JS files. We need to use all of them in our program. Client will need to make 30 HTTP requests = bandwidth problem. So Webpack will merge all the 30 files into 1 single JS file.

Webpack only understands JS and JSON. So we will use loaders. Loaders will translate TS or JSX into JS.
[How to use loaders](https://medium.com/nerd-for-tech/intro-to-webpack-loaders-723fcd717821)

**Getting Started with Webpack**
We begin with creating a _webpack_config.js_ file. This is a config file. We will use CommonJS for this.

# Jest

**test suites** - basically the file containing the tests
(ex. App.test.ts, fsUtils.test.ts)

**test**

```ts
test("fsUtils.readFiles()", async () => {
  const files = await fsUtils.readFiles(mock_path);
  expect(files).toEqual(["test1.txt", "test2.txt"]);
});
```

**describe vs test**
describe is used for grouping tests together.
test is used for actually testing

```ts
describe('Circle class', function() {
  describe('area is calculated when', function() {
    it('sets the radius', function() { ... });
    it('sets the diameter', function() { ... });
    it('sets the circumference', function() { ... });
  });
});
```

# Testing - Matchers

Matchers - test values in different ways

## Setup and Teardown

Sometimes you use _setup_ before EACH test case (like restoring an object that is tested back to normal).

Or sometimes you want to clean something up after EACH test case

Like so:

```ts
beforeEach(() => {
  initializeCityDatabase();
});

afterEach(() => {
  clearCityDatabase();
});
```

But sometimes you don't want to cleanup after every tests. Maybe just in the beginning or end.

```ts
beforeAll(() => {
  return initializeCityDatabase();
});

afterAll(() => {
  return clearCityDatabase();
});
```

# TypeScript

tsconfig.json

- Configure the TS language in Vscode
