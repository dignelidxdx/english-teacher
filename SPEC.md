# Product and Design Specification: English Teacher Website

## Purpose

Create a responsive Spanish-first website for an online English teacher. It should introduce her, show the kinds of personalized support she offers, answer common learner questions, and guide visitors toward WhatsApp or an appointment schedule when those destinations are configured.

## Users and outcomes

- **Prospective learner:** understands whether the classes match a specific goal, level, and context; can take a clear next step.
- **Teacher:** presents her profile and services and manages availability and appointments in Google Calendar.

The business outcome is to turn relevant visits into useful learner inquiries. Conversion targets are unknown and must not be invented.

## Goals, non-goals, and boundaries

### Goals

- Build trust through a personal, warm presentation and teacher-approved details.
- Explain personalized one-to-one classes, mentoring, and interview preparation.
- Make the learning approach and suitable learner goals easy to scan.
- Offer FAQ, WhatsApp contact, and Google Calendar scheduling as the relevant setup becomes available.
- Work well on mobile and desktop, with accessible navigation and content.

### Non-goals for this MVP

- User accounts, a private admin dashboard, student records, payment processing, or a custom booking backend.
- Replacing Google Calendar as the source of appointment availability and confirmed bookings.
- Unverified testimonials, student counts, outcome statistics, credentials, prices, or guarantees.

### Boundaries

- Static React frontend; no server or database.
- WhatsApp and Google Calendar are outbound/embedded services, not functionality owned by this app.
- Keep the original uploaded photos local to this repository; do not publish or deploy them from this task.

## Confirmed product facts

From the user's description and the teacher's supplied promotional post:

- Classes are online and personalized to the learner's objective.
- Offers include one-to-one English classes, mentoring, and preparation for job interviews.
- The post presents levels A1–B2 and says classes may be in English and Spanish.
- The advertised learning approach emphasizes speaking from the first lesson, simplified grammar, real conversations, useful vocabulary, and personalized classes.
- The user clarified the teaching sequence: begin with conversation and the learner's goal, give constructive corrections, then layer vocabulary, phrasal verbs, verb tenses, and grammar as needed.
- Example learner goals include travel, work opportunities, understanding films/music, and speaking with more confidence.

Treat these as supplied content; have the teacher review the final wording before public launch.

## Primary journeys

1. A learner lands on the home page, recognizes a goal they care about, explores the matching class/mentoring option, reads relevant FAQs, then contacts the teacher or checks availability.
2. A visitor chooses a configured Google Calendar time and completes booking in Google's public booking page.
3. A visitor follows a WhatsApp link with a prefilled question and starts a conversation with the teacher.

## Page sections and content

1. **Navigation:** text brand placeholder based on “Aprende inglés con confianza”; section links and a primary contact action when configured.
2. **Hero:** concise learner-centered headline, online/A1–B2 context, two internal calls to action, and the supplied teacher portrait.
3. **Learning approach:** speaking, practical vocabulary, simplified grammar, and personalized lessons.
4. **Services:** one-to-one classes, mentoring, and interview preparation; descriptions use only approved facts.
5. **Learning goals:** travel, work, films/music, and speaking confidence, presented as possibilities rather than guaranteed results.
6. **Conversation-first learning steps:** begin by speaking; tailor practice to the learner's goal; offer corrections that support growth; add vocabulary, phrasal verbs, verb tenses, and grammar gradually.
7. **About the teacher:** personal introduction placeholder until her name and verified bio are supplied; use no invented credentials.
8. **Availability:** embed the configured Google Calendar appointment schedule when a public booking URL is supplied; otherwise show a transparent “agenda en preparación” state. Do not expose the teacher's email address or phone number.
9. **FAQ:** draft questions about levels, online modality, personalization, interview preparation, and booking. Answers about availability point to the configured calendar or WhatsApp, never to a nonexistent booking flow.
10. **Final contact and footer:** use the configured public booking page when available. WhatsApp is optional and must remain disabled while its number is private.

## Functional requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| FR-1 | Present the teacher's offer, supported learner goals, A1–B2 range, online modality, and supplied approach. | A visitor can summarize whom the service helps and find a relevant section. |
| FR-2 | Present the three service types provided by the user. | Each is readable, distinct, and has a useful in-page or configured external next step. |
| FR-3 | Show an accessible FAQ. | Native disclosure controls work by keyboard and touch and expose expanded state correctly. |
| FR-4 | Use a prefilled WhatsApp link when an international phone number is configured. | The generated URL encodes the Spanish message and targets only the supplied teacher number. If missing, do not render a broken/fake link. |
| FR-5 | Embed or link the public Google Calendar appointment schedule when configured. | The booking page fits narrow and wide viewports; otherwise the UI clearly states the schedule is pending. |
| FR-6 | Use the supplied teacher portrait on the page. | Image has meaningful alt text, responsive crop, and no unsupported biographical caption. |
| FR-7 | Support responsive, keyboard-accessible navigation. | Visible focus, semantic landmarks/headings, usable tap targets, and no horizontal overflow at small widths. |
| FR-8 | Preserve privacy and accuracy. | No custom student data, secrets, invented testimonials, fake metrics, or private calendar details. |

## Design references and approach

The user asked for a result informed by [jemjaf](https://jemjaf.com/) and [OriRemoter](https://www.oriremoter.com/), with the personal portfolio as a secondary reference. Use broad patterns only:

- From jemjaf: clear first-screen value proposition, scannable benefits, a simple learning path, FAQ, and repeated next steps.
- From OriRemoter: founder-led storytelling, an editorial headline, prominent portrait, rounded panels, and soft transitions between sections.
- From the portfolio and supplied React/TypeScript organization article: keep application composition, feature UI, content, and styles findable. Do not copy its older JavaScript/Webpack stack or import its Bootstrap, Firebase, Redux, or authentication dependencies.

### Approaches considered

1. **Vite + React + TypeScript, one responsive page (selected):** matches the requested React MVP, supports the content and small interactive FAQ, and stays static. Search metadata can be basic; revisit server rendering only if measured discoverability needs justify it.
2. **Next.js:** useful if server rendering, route-level SEO, or server features are required. Those needs are not currently confirmed and it adds framework/runtime concepts.
3. **Full booking/student-management application:** would require private data, identity, storage, and operational policies. It conflicts with the agreed no-login, frontend-only first version.

## Technology and structure

- **Platform:** responsive web.
- **Stack:** Vite + React + TypeScript, strict TypeScript, plain CSS, no router/state/UI libraries for the single-page MVP.
- **Data:** static teacher-approved content in typed source modules.
- **Integrations:** configured `wa.me` link and optional public Google Calendar appointment-schedule iframe/link. No private calendar API.
- **Suggested structure:**

```text
src/
  app/                         App composition and browser entry point
  features/public-presence/    Landing page sections and page composition
  content/                     Teacher-approved services and FAQ copy
  config/                      Optional public contact and booking URLs
  styles/                      Palette tokens and responsive styles
public/images/                 Supplied, approved static portrait asset(s)
```

Add hooks, utilities, services, types, or shared UI only when real reusable behavior appears.

## Visual direction and palette

The supplied promotional post sets the palette. Hex values are approximate visual estimates and can be refined from original brand files. Use the post for color/tone cues only; do not copy its composition, copy, flags, or decorative assets.

| Token | Hex | Use |
|---|---|---|
| `color-canvas` | `#F7EEEB` | Warm blush background |
| `color-surface` | `#FFFDFC` | Cards and reading surfaces |
| `color-text` | `#263445` | Body text |
| `color-primary` | `#112E52` | Headings, navigation, primary buttons |
| `color-highlight` | `#D9EAF3` | Pale blue content highlights |
| `color-accent-blue` | `#79A6C5` | Decorative strokes and icons; avoid white text on this color |
| `color-accent-gold` | `#F2BD4A` | Small decorative emphasis; pair with dark text if used behind text |
| `color-border` | `#D8C9C5` | Subtle separators and outlines |

Calculated contrast ratios: primary navy on canvas **11.97:1**, body text on surface **12.48:1**, primary navy on pale blue **11.07:1**, white on primary navy **13.67:1**, white on medium blue **2.60:1**, navy on medium blue **5.25:1**, and dark text on gold **7.32:1**. Do not use white text on the medium blue. Recheck if tokens change.

Overall tone: warm, confident, and personal; editorial serif display headings paired with a readable system sans-serif body, rounded cards, soft wave/curve transitions, and restrained sparkle/line accents. Use the teacher's portrait prominently but do not alter her appearance. The second supplied photo is not needed in the first composition.

## Open questions for launch configuration

- Teacher's preferred public name, short verified bio, and any credentials she wants displayed.
- WhatsApp number in international format and approved prefilled message.
- Public Google Calendar booking URL/embed code, appointment length, schedule rules, and time zone.
- Whether the public site should be Spanish-only or bilingual.
- Pricing policy, if prices should be displayed.
- Whether the teacher wants the supplied portrait used as the website hero and whether another web-ready photo is preferred.
- Hosting provider and domain, if deployment is later requested.

## Verification

- Run the available lint and production build after dependencies are installed.
- Manually inspect desktop/mobile composition, keyboard navigation, reduced-motion behavior, external link destinations, and configured/unconfigured contact/booking states.
- Do not claim a real booking works until the teacher's Google Calendar schedule is configured and verified.
- No automated tests are required for this static presentation-only increment unless later behavior warrants them or the user requests them.
