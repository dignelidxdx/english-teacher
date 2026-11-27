# English Teacher Website

A Spanish-first website for an online English teacher. It presents personalized one-to-one classes, mentoring, interview preparation, frequently asked questions, and a path to check availability or get in touch.

## Stack

- React + TypeScript
- Vite
- Plain CSS with design tokens based on the teacher's supplied promotional artwork

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

## Project structure

```text
src/
  app/                         App composition and browser entry point
  config/                      Public contact and booking configuration
  content/                     Services, learning goals, and FAQ copy
  features/public-presence/    Landing page and its sections
  styles/                      Palette tokens and global styles
public/images/                 Teacher portrait used by the landing page
```

## Contact and availability setup

The WhatsApp number and prefilled message are configured in `src/config/contact.ts`. Keep the number empty if it must remain private. The provided public booking-page link is configured there. To embed the inline calendar, set `VITE_GOOGLE_CALENDAR_EMBED_URL` in a local `.env` file to the iframe `src` from Google Calendar's website-embed code. Booking and embed URLs are public by design; do not add a personal email address or phone number to the repository.

This MVP has no login, backend, student database, or custom booking service. Google Calendar remains responsible for availability and confirmed appointments.

## Product documents

- [Product and design specification](SPEC.md)
- [Capability map](CAPABILITY-MAP.md)
- [Implementation plan](docs/plans/react-scaffold.md)
- [MVP Web Studio skill](.agents/skills/mvp-web-studio/SKILL.md)

## License

MIT. See [LICENSE](LICENSE).
