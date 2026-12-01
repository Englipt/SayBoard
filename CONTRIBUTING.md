# Contributing to SayBoard

Thank you for helping make essential communication easier.

## Useful contributions

- Accessibility and keyboard-navigation improvements
- Feedback from people who use AAC or experience unreliable speech
- Better default phrases based on real, consented user research
- Offline reliability and browser compatibility fixes
- Clearer language and interface testing

## Before opening an issue

Search existing issues first. Do not include names, health records, care plans, contact details, or screenshots containing personal information. A fictional example is usually enough to explain the problem.

## Development

SayBoard is a buildless static application. Serve `dist` over HTTP:

```bash
npx http-server dist
```

Test changes with a keyboard and at narrow and wide viewport sizes. For offline changes, load the app once, disconnect the server or network, and verify that the core board still opens.

## Pull requests

Keep each pull request focused. Describe the user need, the behavior before and after the change, and the checks you performed. Phrase additions should explain who benefits and why the wording is clear, respectful, and actionable.
