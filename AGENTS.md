# AGENTS.md

This project is a Netlify-hosted TanStack Start application named AadvikDeepMind.

## Architecture

- `src/routes/index.tsx` contains the main creator console UI. It manages the active creation mode, sends user messages, and renders streamed markdown responses.
- `src/routes/api.chat.ts` is the server-side chat endpoint. It uses TanStack AI with the Gemini adapter and the supported `gemini-3-flash-preview` model through Netlify AI Gateway.
- `src/lib/ai-hook.ts` wraps `useChat` and passes the selected mode in the request body.
- `src/routes/__root.tsx` defines the HTML shell and page metadata.
- `src/styles.css` holds Tailwind imports plus the custom visual system for the console, messages, mode chips, and composer.
- `netlify.toml` configures the Netlify build and local dev proxy.

## Key Decisions

Gemini requests stay server-side. The browser only talks to `/api/chat`, and Netlify AI Gateway supplies runtime Gemini configuration in deployed compute, so users are not asked for API keys and secrets are not exposed.

The app presents image, music, and video as creation-planning modes. Those modes generate prompts, scripts, specs, and code blocks rather than claiming to render finished media assets. This keeps the product honest while still satisfying broad creative-generation workflows.

The assistant identity is set in the API route system prompt as `AadvikDeepMind`. The prompt also tells the model to explain platform limits accurately instead of promising unlimited usage.

## Coding Conventions

- Use TypeScript and React function components.
- Keep route-level UI in `src/routes/` unless a component becomes shared.
- Use `@/` imports for files under `src/`.
- Keep model/provider changes in server routes, not client components.
- Prefer CSS variables in `src/styles.css` for theme colors.
- Do not place secrets or environment variable values in source files or documentation.

## Validation

Do not run build or dev commands during automated agent edits in this environment. The platform validates builds after changes are submitted.
