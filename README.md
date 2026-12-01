# SayBoard

SayBoard is a local-first, installable communication board for people who cannot reliably use speech. It is designed for moments when typing a full sentence, finding the right words, or making speech understood is difficult.

## Live app

[Open SayBoard](https://sayboard-offline-communication.effortlesslorikeet5.chatgpt.site)

The hosted preview currently requires ChatGPT sign-in. The application itself has no account system and can be deployed on any static host.

## Who it is for

SayBoard may help people with aphasia, dysarthria, speech loss after surgery or stroke, autistic people during shutdown, and anyone who needs a low-effort way to communicate essential needs. It can also help families, support workers, and clinical staff offer a consistent set of choices.

SayBoard is a communication aid. It is not an emergency service, diagnostic tool, or medical device.

## What the MVP includes

- Large phrase cards grouped by everyday situation
- Immediate yes, no, and uncertain responses
- Text-to-speech using voices installed on the device
- A full-screen message view for noisy or shared environments
- User-created phrase buttons stored in the browser
- Extra-large text and high-contrast display options
- Installable PWA behavior and offline use after the first successful load
- No analytics, cloud profile, or application server

## Run locally

Serve the `dist` directory over HTTP so that service worker features are available.

```bash
npx http-server dist
```

Then open the URL printed by the server. No build step or runtime dependency is required.

## Privacy model

Custom phrases and preferences are stored in browser local storage. They are not sent to an application server. Anyone with access to the device or browser profile may still be able to view them, so avoid storing information that is unnecessarily sensitive.

## Project status

SayBoard is an early public MVP. Feedback from AAC users, speech and language professionals, disabled people, families, and support workers is especially welcome. Please do not include personal health information in issues or screenshots.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). By participating, you agree to keep discussions respectful and avoid sharing identifiable care or medical information.

## License

MIT — see [LICENSE](LICENSE).

