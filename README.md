# simple-issue-close-suggest

Suggest issues to close from PR title/body tokens and fixes #N references.

## Usage

```yaml
name: Simple Issue Close Suggest
on:
  pull_request:

permissions:
  contents: read
  pull-requests: write

jobs:
  simple-issue-close-suggest:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dmytropaduchak/simple-issue-close-suggest@v0.1.0
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
```

## Develop

```bash
npm install && npm run build
```
