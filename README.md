# Jorge Marrero — personal website

The source for [jorgemarrero.netlify.app](https://jorgemarrero.netlify.app/), a
lightweight, one-page portfolio for Jorge Marrero.

## Local preview

Serve the `static` directory with any local HTTP server. For example:

```sh
python3 -m http.server 8000 --directory static
```

Then open `http://localhost:8000`.

## Checks

```sh
npm test
npm run build
```

The production site is static and dependency-free. Netlify publishes the
`static` directory after the validation step succeeds.
