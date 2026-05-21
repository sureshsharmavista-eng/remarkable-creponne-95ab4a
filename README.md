# AadvikDeepMind

AadvikDeepMind is a Gemini-powered creator console built for Netlify. It lets visitors chat, generate implementation-style code blocks, and draft prompts or production plans for images, music, and video without entering their own Gemini API key.

The application runs model requests from server-side TanStack Start API routes through Netlify AI Gateway. Netlify injects the Gemini gateway configuration at runtime, so the deployed site can call the supported Gemini model without exposing credentials in the browser.

## Key Technologies

- TanStack Start and TanStack Router for the full-stack React application
- React 19 for the interactive creator interface
- Tailwind CSS 4 plus custom CSS for the visual system
- TanStack AI for streaming chat responses
- Netlify AI Gateway for keyless server-side Gemini access
- Netlify deployment configuration in `netlify.toml`

## Run Locally

Install dependencies, then start the Netlify dev server so API routes run in a Netlify-like environment:

```bash
npm install
netlify dev
```

The app is configured for Netlify dev on port `8888`, with the TanStack development server proxied behind it.

## Notes

The app does not ask users for API keys. In deployed Netlify compute, Gemini access is handled by AI Gateway credits and provider availability. Image, music, and video modes generate prompts, scripts, specs, and code; they do not render finished media files unless a separate rendering service is added later.
