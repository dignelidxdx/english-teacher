# Capability Map: English Teaching Website

| Module | Responsibility | Depends on | Initial scope |
|---|---|---|---|
| public-presence | Present the teacher, tailored English services, answers to common questions, and a WhatsApp contact path | — | Included |
| scheduling | Show available appointments and let prospective learners request or book a session through a Google Calendar appointment schedule embedded in the website | public-presence | Included, pending calendar configuration |
| learner-management | Maintain a private directory of students and manage their classes inside this product | — | Deferred; the initial release has no login or private admin area |

## Build order

1. `public-presence` — establish the responsive website and primary inquiry journey.
2. `scheduling` — add the teacher's configured Google Calendar appointment schedule and verify the booking handoff.
3. `learner-management` — reconsider only if a private student/class management workflow is needed beyond Google Calendar and external tools.

## Boundaries

The initial website does not own student records or class persistence. The teacher manages appointment availability and booked sessions in Google Calendar. Do not expose a personal calendar or private event details. The public appointment booking page is shared intentionally and may reveal the Google account's display name and profile photo; confirm the account identity before embedding it.
