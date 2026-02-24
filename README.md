# Grouparoo + Azure Synapse (MSSQL) Project

This repository is a customized Grouparoo project that adds a local Azure Synapse (MSSQL) integration. It packages a working environment with Postgres (for Grouparoo metadata), Redis (for background jobs), and an MSSQL server for development and demos, plus a custom plugin that lets Grouparoo connect to Synapse/MSSQL for table- and query-based imports.

# 🏗 Build & Project Structure

The project uses a custom Docker build to inject local plugins and patches into the Grouparoo environment.

### Directory Layout:
- `config/`: **Current Active Config**. Keep this empty to enable the Web UI (UI-Config mode), or add `.js` files to enable Code-Config mode.
- `plugins/synapse/`: Source code for the custom Azure Synapse plugin.
- `scripts/`:
  - `patch-core.js`: **Critical script** that patches `@grouparoo/core` to allow it to resolve local plugins correctly.
  - `init-mssql.js`: Helper script to initialize the MSSQL container with test data.
- `Dockerfile`: Multi-stage build that installs dependencies, applies patches, and copies configuration.
- `docker-compose.yml`: Orchestration file for all services.

---

## Use Cases

- Sync customer profiles from Synapse into downstream destinations supported by Grouparoo (e.g., Salesforce, Marketo, BigQuery, Snowflake).
- Build “customer 360” by importing from arbitrary Synapse queries and modeling records via the UI.
- Run ad-hoc query imports for campaigns or analytics projects.
- Local development and POCs against an MSSQL instance without touching production data.

## Case Studies

1) Import a Users Table and Export to a Destination  
- In the UI, create an App “Azure Synapse” and fill host/port/database/user/password.  
- Add a Source → “Synapse Table Import”, pick a table like dbo.users, map a unique identifier (e.g., user_id).  
  - Create a Destination (e.g., CSV or one of the installed plugins in [package.json](file:///Users/pmalla/git/grouparoo-synapse/package.json).
- Run a sync and verify exported records.

2) Ad-hoc Query Import for a Campaign  
- In the UI, create a Source → “Synapse Query Import”.  
- Provide a SELECT query that returns the properties you want to track (ensure it has a stable ORDER BY for pagination).  
- Schedule or run on-demand; map properties to build Groups and drive downstream syncs.

## Project Architecture

- Web Server: Grouparoo UI + API.  
- Worker: Background jobs (imports, exports, schedules).  
- Postgres: Grouparoo metadata database.  
- Redis: Job queue and cache.  
- MSSQL: Local Synapse-compatible source for development.

Key files:
- [docker-compose.yml](file:///Users/pmalla/git/grouparoo-synapse/docker-compose.yml) – Orchestrates services and roles.  
- [Dockerfile](file:///Users/pmalla/git/grouparoo-synapse/Dockerfile) – Production build with core patch for local plugin resolution.  
- [scripts/patch-core.js](file:///Users/pmalla/git/grouparoo-synapse/scripts/patch-core.js) – Adjusts @grouparoo/core to resolve the local plugin directory.  
- [plugins/synapse](file:///Users/pmalla/git/grouparoo-synapse/plugins/synapse) – All Synapse integration sources and tests.

## Getting Started

### 1) Prerequisites

- Docker (or Podman) installed.
- Node 16.x if running locally. Containers use Node 16.20.2.

### 2) Environment Variables

Create a .env at the project root with the following as a starting point:

```
# Grouparoo metadata DB and Redis
DATABASE_URL=postgres://postgres:postgres@db:5432/postgres
REDIS_URL=redis://redis:6379/0

# Web
PORT=3000
WEB_SERVER=true
WORKERS=0

# MSSQL (local Synapse dev)
MSSQL_HOST=mssql
MSSQL_USER=sa
MSSQL_PASSWORD=Password123!
MSSQL_DB=master
```

Adjust as needed for your environment.

## Running the Server

You can run Grouparoo entirely in containers (recommended), or run the Node process locally against containerized services.

### Development

- Containers (recommended for end-to-end dev):
  - Build and start:
    - Docker: `docker compose up --build -d`
    - Podman: `podman-compose up --build -d`
  - Access the UI at http://localhost:3000
  - Rebuild after plugin code changes so the container picks up updates.

- Local Node process (for quick iteration on the plugin):
  - Install dependencies:
    - `npm install`
    - `cd plugins/synapse && npm install`
  - Ensure Postgres/Redis/MSSQL are reachable (either run your own or expose compose ports accordingly).
  - Start the dev server:
    - `npm run dev` (runs node_modules/@grouparoo/core/bin/dev)

### Test

- Plugin tests:
  - `cd plugins/synapse`
  - `npm install`
  - `npm test`
  - Jest is configured in [jest.config.js](file:///Users/pmalla/git/grouparoo-synapse/plugins/synapse/jest.config.js).

### Production

- Build and run the full stack (containers):
  - `docker compose up --build -d` (or `podman-compose up --build -d`)
  - Containers start with NODE_ENV=production per the [Dockerfile](file:///Users/pmalla/git/grouparoo-synapse/Dockerfile).
- Scale workers (example):
  - `docker compose up -d --scale grouparoo-worker=3`

## Accessing the App

- Browser: http://localhost:3000  
  - On first run, you’ll be guided to create a Team and Admin user.  
  - With an empty [config/](file:///Users/pmalla/git/grouparoo-synapse/config) directory, the UI is fully unlocked for configuration (UI-Config mode).

## Inspecting Logs

- All services:
  - Docker: `docker compose logs -f`
  - Podman: `podman-compose logs -f`
- Specific services:
  - Web: `docker compose logs -f grouparoo-web`
  - Worker: `docker compose logs -f grouparoo-worker`
  - DBs: `docker compose logs -f db` / `docker compose logs -f redis` / `docker compose logs -f mssql`

## Troubleshooting

- “Add App” or “Plugins” not visible  
  - Ensure [config/](file:///Users/pmalla/git/grouparoo-synapse/config) is empty and you’re not mounting code-config files.
- MSSQL not ready  
  - The MSSQL container may take ~30–60s. Check logs: `docker compose logs -f mssql`.
- Redis/Postgres connectivity  
  - Verify `REDIS_URL` and `DATABASE_URL` in .env; ensure containers are up.
- Rebuild for plugin changes  
  - The container needs a rebuild to pick up local plugin edits.

## Notes for Contributors

- The plugin registers itself at boot via an ActionHero initializer: [plugin.js](file:///Users/pmalla/git/grouparoo-synapse/plugins/synapse/initializers/plugin.js).
- Table import and query import use @grouparoo/app-templates under the hood; MSSQL pagination relies on ORDER BY with OFFSET/FETCH.
- An example MSSQL initializer for seeding data is provided at [init-mssql.js](file:///Users/pmalla/git/grouparoo-synapse/plugins/synapse/initializers/init-mssql.js) (opt-in).

