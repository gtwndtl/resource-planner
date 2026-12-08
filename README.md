# Resource Planner

A portfolio project for planning team assignments by week. The repository contains an Angular frontend and an ASP.NET Core API.

## Run locally

Install Node.js 24 and the .NET 10 SDK.

Frontend (http://localhost:4200):

```sh
cd frontend
npm ci
npm start
```

API (http://localhost:5271/api/health), from the repository root:

```sh
dotnet run --project backend/ResourcePlanner.Api.csproj --launch-profile http
```

The API was generated with `dotnet new webapi --name ResourcePlanner.Api --framework net10.0 --output backend`. The initial API exposes a health endpoint and serves OpenAPI at `/openapi/v1.json` in development. Assignment storage is a later milestone.

The frontend was generated with Angular CLI using `npx @angular/cli@22 new resource-planner --directory frontend --style=scss --routing --standalone --skip-git --skip-install --defaults`. Run `npm test -- --watch=false` from `frontend` to check the starter app.

## Local SQL Server

The Compose file defines a local SQL Server Developer instance. With Docker Compose installed, copy `.env.example` to `.env`, set a strong `MSSQL_SA_PASSWORD`, and run `docker compose up -d sqlserver`. The starter frontend and health endpoint can run independently of SQL Server.

## Milestones

1. Scaffold the Angular app and ASP.NET Core API.
2. Build the weekly Planner with sample people and assignments.
3. Add assignment editing, drag interactions, and capacity feedback.
4. Persist assignments with EF Core and SQL Server.
5. Test and publish the demo.
