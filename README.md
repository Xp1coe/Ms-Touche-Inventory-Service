# MS Touche Inventory Service

Run these commands from the repository root with Node.js 22.12 or newer and npm.

```powershell
npm run setup
if (!(Test-Path server/.env)) { Copy-Item server/.env.example server/.env }
npm start
```

On a fresh checkout, copy the example only if you do not already have a local
`server/.env`. Set `MONGODB_URI` in that file to a reachable MongoDB database.
The example uses local MongoDB. The React app opens at
http://localhost:3000 and connects to the Express API on port 5000.

- `npm run dev` also starts the client and API.
- `npm test` runs the client tests once.
- `npm run build` creates the production client bundle in `client/build`.
- `npm --prefix server audit --omit=dev` checks API dependencies. Run the same command with `client` to check client runtime dependencies.
