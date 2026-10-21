# Amazon — Educational Marketplace

Full-stack e-commerce project: ASP.NET Core API and React client.

## Stack

- Backend: ASP.NET Core 8, Entity Framework Core (SQL Server), JWT, Swagger
- Frontend: React, React Router, Axios, Sass, Tailwind, Swiper
- Architecture: Web (API) → BLL (services/DTOs) → DAL (entities, repositories, migrations)

## Features

- Product catalog, categories, attributes, and filters
- Shopping cart and orders
- Auth: login, registration, password reset
- Reviews, banners, seller and buyer roles

## Structure

```
Amazon/
├── Amazon/          # .NET solution (Web, BLL, DAL)
└── amazon-client/   # React SPA (dev proxy → https://localhost:7292)
```

## Local configuration

`Amazon/Web/appsettings.json` contains placeholders only. Set real values with .NET User Secrets:

```bash
cd Amazon/Web
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "YOUR_CONNECTION_STRING"
dotnet user-secrets set "Jwt:SecretKey" "YOUR_LONG_RANDOM_SECRET"
```

You can also set `Jwt:Issuer`, `Jwt:Audience`, and `Jwt:ExpirationMinutes` the same way if needed.

## Getting started

### Backend

```bash
cd Amazon
dotnet restore
dotnet run --project Web
```

### Frontend

```bash
cd amazon-client
npm install
npm start
```
