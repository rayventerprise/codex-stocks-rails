# Codex Stocks Rails

A Rails 7 + React single-page experience for browsing stocks and managing a simple watchlist through JSON API routes.

## Getting started

1. Install Ruby 3.2.x and Node.js.
2. Install gems and JavaScript packages:

```bash
bundle install
npm install
```

3. Set up the database and seed demo data:

```bash
bin/rails db:setup
```

4. Build assets (in separate terminals when developing):

```bash
npm run build -- --watch
npm run build:css -- --watch
```

5. Start the Rails server:

```bash
bin/rails server
```

Visit http://localhost:3000 to use the React watchlist UI. All stock and watchlist interactions flow through the JSON API mounted under `/api`.
