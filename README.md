# VidemundusSite

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.4.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

### Local API HTTPS certificate

The development environment calls the .NET API at `https://localhost:7088`.
Node.js must trust its development certificate when rendering pages on the server.
`npm start` exports the public .NET development certificate to a temporary file
and configures Node to trust it for that server process. It also preserves any
certificates already specified in `NODE_EXTRA_CA_CERTS`. The .NET SDK must be
installed and the API must use the same .NET development certificate.

Trust the certificate for browser requests as well (once per development
certificate):

```powershell
dotnet dev-certs https --trust
```

Restart the development server if the API's certificate changes. Start it with
`npm start` (or the VS Code `npm: start` task), not a direct `ng serve`, so that
the certificate is configured on every launch. The export contains no private
key. If the API uses a custom certificate, configure Node to trust that
certificate's issuing CA through `NODE_EXTRA_CA_CERTS` instead. Do not disable
TLS certificate verification.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
