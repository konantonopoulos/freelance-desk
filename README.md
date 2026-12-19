# FreelanceDesk

FreelanceDesk is a web app for keeping track of freelance projects, working hours and estimated earnings. Each project has its own hourly rate, and work entries keep the rate that applied when the time was logged.

The app is still at an early stage. The current version covers project management, manual time entries and a simple overview. Payment tracking, expenses and tax estimates are planned for later releases.

## Features

- Create projects with an hourly rate in EUR.
- Archive projects without losing their work history.
- Record hours, dates and optional notes against active projects.
- View logged hours and estimated gross earnings across projects.
- See logged hours and gross earnings for each project, including archived projects.
- Load fictional sample data to try the app.
- Keep data in the browser using `localStorage`.

Editing and deleting entries are not supported yet. There is no backend or payment tracking in this version.

## Tech stack

- Angular 21 and TypeScript
- Angular Router and signals
- CSS
- Vitest for calculation tests

## Run locally

Use Node.js 22.16.0 with npm on Linux or macOS. This matches `.nvmrc`. Node.js 24 is also supported.

```bash
npm ci
npm start
```

Open http://localhost:4200. Add a project and then create an entry in the **Work log**, or load the sample data from the empty overview page.

Run the unit tests and production build together.

```bash
npm run check
```

## Data storage

Projects and work entries are stored locally in the browser under the `freelance-desk-data-v1` key. They remain available after a page refresh, but they are not shared across browsers or backed up. Clearing the browser's site data will remove them.

FreelanceDesk uses the minutes and hourly rate saved with each entry. It rounds each amount to the nearest cent, with half cents rounded up, then adds the rounded amounts. The totals estimate gross earnings before taxes and fees. The app does not track payments received.

The repository includes fictional examples only. There are no real work records or customer details in the sample data.

## Planned work

The next steps include editing and filtering entries, payment tracking, expenses, reporting and tax estimates for Greece. A local ASP.NET Core API with EF Core and SQLite is also planned. SQLite can run on macOS without a separate database server or paid hosting.

See [ROADMAP.md](ROADMAP.md) for the planned changes.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
