# Resource Planner

I'm building a weekly calendar for assigning people to projects and spotting days when someone has too much work booked. The Angular app and ASP.NET Core API are set up. The first feature will be the weekly view with sample assignments.

## Run locally

You'll need Node.js 24 and the .NET 10 SDK. Start the Angular app in one terminal.

```sh
cd frontend
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). In a second terminal, start the API from the repository root.

```sh
dotnet run --project backend/ResourcePlanner.Api.csproj --launch-profile http
```

The API currently serves the template's [sample endpoint](http://localhost:5297/weatherforecast) and [OpenAPI document](http://localhost:5297/openapi/v1.json). SQL Server will be used when assignments are saved. You can run both apps today without starting the database.
