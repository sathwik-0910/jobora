# Jobora — Career OS prototype

An interactive prototype based on the supplied career-platform poster. The visual system uses charcoal surfaces, pink-to-gold gradients, eight connected tools, and a career-stage journey.

## Run locally

Requires Node.js 18 or newer. No dependency installation is needed.

```sh
npm start
```

Open http://127.0.0.1:5173. Run `npm test` for the unit checks.

## Features

- Discovery questionnaire with four career directions.
- Stage-aware roadmaps and persistent milestone tracking.
- Four practice lessons per direction, with completion tracking.
- Personal project showcase, optional validated project links and removal.
- Search and type filters, saved jobs, detail views and local demo applications.
- Sample hackathon and workshop listings with local interest recording.
- Editable professional profile and text-file export.
- Contextual guided chatbot with career, learning, project, resume and interview responses.
- Demo login/profile creation with required acceptance of prototype terms.
- Hosted ChatGPT sign-in link, terms, privacy explanation and local-data deletion.

## Prototype boundaries

The screenshot is a concept poster, not a complete website specification. This implementation recreates its visible style and feature areas; it cannot reproduce unseen pages or unknown behavior.

The assistant is rule-based, not a live LLM. All job and event listings are explicitly fictional. Applications and registrations remain local. Demo login does not verify email or collect a password. Private hosted access is enforced by Sites/ChatGPT independently. Browser data does not sync between devices. No production recruitment, payment, account or external-message workflow is implemented.

Before a production launch, connect a server-side AI provider using managed secrets, implement authenticated durable user storage, connect legitimate opportunity sources, replace demo content, and review the draft terms and privacy copy with the operator's actual details.

## Quality and validation

- **Code quality:** Small dependency-free ES modules; pure recommendation, roadmap, chatbot and URL-validation logic separated from UI code.
- **Security:** No API secrets or passwords in frontend code. User-entered content is HTML-escaped. Project URLs allow only HTTP(S); external links use noopener/noreferrer. Demo data can be erased. Real authorization remains a production integration, not local storage.
- **Efficiency:** Static HTML/CSS/JavaScript; no framework runtime or build step. Fonts are the only external visual resource.
- **Testing:** Five Node unit tests cover four discovery paths, stage-sensitive roadmaps, contextual next steps, demo disclosures and unsafe URL rejection. Browser checks cover discovery, milestone progress, learning, project text escaping, job filtering/saving, demo applications, profile saving, chatbot context and mandatory terms validation. Desktop and 390px mobile layouts inspected; no page-level horizontal overflow observed on mobile.
- **Accessibility:** Semantic headings, named form controls, native modal focus containment, focus restoration, keyboard focus styles, skip link, live feedback, reduced-motion support and responsive layout. This is not a formal WCAG audit.
- **Problem alignment:** All eight visible poster modules are represented by interactive prototype workflows.

## Source map

- `dist/index.html`: landing page and modal shell.
- `dist/styles.css`: visual system and responsive breakpoints.
- `dist/app.js`: state, forms and feature views.
- `dist/logic.js`: pure career logic and safe URL validation.
- `tests/logic.test.js`: automated checks.
- `server.mjs`: local preview server, bound to loopback only.

Hosted site identity is in `.openai/hosting.json`. Do not duplicate that identity for a new site.
