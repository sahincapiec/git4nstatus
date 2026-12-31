# git4nstatus

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/sahincapiec/git4nstatus)](https://github.com/sahincapiec/git4nstatus/issues)

REST API that reports recent activity for GitHub users: the 5 most recent public events and the 3 most recent gists for each requested user. Data is fetched from the GitHub REST API, persisted to MongoDB (deduplicated by id), and returned to the client.

Stack: [Fastify 5](https://fastify.dev), [TypeScript](https://www.typescriptlang.org), [MongoDB Node driver](https://www.mongodb.com/docs/drivers/node/), [Jest](https://jestjs.io) with ts-jest.

## API routes

### `POST /stats`

Returns the 5 most recent public events and the 3 most recent gists for each requested user.

Request body:

```json
{
  "users": ["octocat", "mona"]
}
```

`users` is required and must be a non-empty array of GitHub logins. A body that does not match the schema is rejected with `400`.

Response — an array with one entry per requested user:

```json
[
  {
    "login": "octocat",
    "events": [["<event id>", { "id": "<event id>", "type": "PushEvent" }]],
    "gists": [{ "id": "<gist id>" }]
  }
]
```

- `events`: `[id, event]` pairs, most recent first, at most 5.
- `gists`: objects, most recent first, at most 3.

## Environment variables

Configure them in **config/dev.env** or as system variables; system variables take priority (`env-cmd` runs with `--no-override`).

| Variable | Used by | Description |
| --- | --- | --- |
| `PORT` | API server | HTTP port to listen on (default `3000`) |
| `DATABASE_URI` | API server, `db-setup` | MongoDB host (e.g. `mongodb://localhost`) |
| `DATABASE_PORT` | API server, `db-setup` | MongoDB port (e.g. `27017`) |
| `DATABASE_NAME` | API server, `db-setup` | Database name; `db-setup` creates its `events` and `gists` collections |
| `DATABASE_STARTUP_COMMAND` | `db-startup` | Command that starts the MongoDB server (platform-specific — adjust to your installation) |
| `LOGGER_LEVEL` | API server | Fastify (Pino) log level (e.g. `warn`) |
| `GITHUB_TOKEN` | API server | Optional GitHub token; raises the GitHub API rate limit from 60 requests/hour (unauthenticated) to the authenticated limit |

## Scripts

The `build*`, `db-*` and `start*` scripts load `config/dev.env` through `env-cmd`; the `test*` scripts run Jest directly. The `-pnpm` variants use `pnpm`/`pnpx` instead of `npm`/`npx`.

| Script | Description |
| --- | --- |
| `build`, `build-pnpm` | Compile the TypeScript sources (`tsc -b`) |
| `build-watching`, `build-watching-pnpm` | Compile the TypeScript sources in watch mode |
| `db-startup` | Start the MongoDB server (`DATABASE_STARTUP_COMMAND`) |
| `db-setup` | Create the database and its `events` / `gists` collections |
| `start`, `start-watching`, `start-watching-pnpm` | Run the compiled server (the watching variants use Node's built-in `--watch`) |
| `test`, `test-pnpm` | Run the Jest test suites |
| `test-watching`, `test-watching-pnpm` | Run the Jest test suites in watch mode |

## Setting up

1. Configure enviroment at **./config/dev.env** file or at system variables. System variables has priority over all others. Adjust `DATABASE_STARTUP_COMMAND` to your MongoDB installation.
2. Run `npm i`.
3. Run `npm run db-startup`.
4. Run `npm run db-setup`.
5. Run `npm run build`.

## Executing

Run `npm run start`. The API listens on `PORT` (default `3000`):

```sh
curl -X POST http://localhost:3000/stats -H "Content-Type: application/json" -d "{\"users\": [\"octocat\"]}"
```

For development with automatic restarts on file changes, run `npm run start-watching`.

## License

[MIT](LICENSE) — Copyright (c) 2026 Samir Hincapié.