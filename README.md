# Full Stack Open — Part 3

Phonebook backend (Node.js + Express).

## Live application

<!-- Replace the placeholder below with your actual deployed URL after running `fly deploy` or connecting to Render. -->

Deployed at: **https://YOUR-APP-NAME.fly.dev** _(update this link)_

Useful endpoints:

- `GET  /api/persons`
- `GET  /api/persons/:id`
- `POST /api/persons`
- `DELETE /api/persons/:id`
- `GET  /info`

## Run locally

```bash
cd "part 3/phonebookbackend/step10"
npm install
npm start          # or: npm run dev
```

Server listens on `process.env.PORT` (falls back to `3001`).

## Deploy to Fly.io

From `part 3/phonebookbackend/step10`:

```bash
fly auth login
fly launch --no-deploy   # accept the existing fly.toml when prompted
fly deploy
fly logs                 # keep this open while testing
```

After deploy, copy the URL Fly prints and paste it above.

## Deploy to Render

1. Push this repo to GitHub.
2. On render.com create a new **Web Service** pointing at the repo.
3. Settings:
   - **Root directory**: `part 3/phonebookbackend/step10`
   - **Build command**: `npm install`
   - **Start command**: `npm start`
4. Render injects `PORT` automatically — the app already reads it.

After deploy, copy the `.onrender.com` URL and paste it above.

