# Resource Planner

Resource Planner shows when people are assigned to projects and how many hours each role has booked. The Planner currently uses sample data. Open it to see three months by project, expand a project to see its roles and people, or switch to the person view.

## Run locally

You'll need Node.js 24 and the .NET 10 SDK. Start the Angular app in one terminal.

```sh
cd frontend
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). In a second terminal, start the API from the repository root.

The UI uses PrimeNG with a custom Aura theme. If you have a [PrimeUI Community key](https://primeui.dev/licenses/community), save it in your local browser console and reload:

```js
localStorage.setItem('primeui-license', 'YOUR_KEY');
```

Keep your key out of Git. PrimeNG may show a license notice when no key is configured.

```sh
dotnet run --project backend/ResourcePlanner.Api.csproj --launch-profile http
```

The API currently serves the template's [sample endpoint](http://localhost:5297/weatherforecast) and [OpenAPI document](http://localhost:5297/openapi/v1.json). SQL Server will be used when assignments are saved. You can run both apps today without starting the database.
