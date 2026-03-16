# Titanbay Interview Task

## Getting Started

### Install dependencies

```bash
npm install
```

### Run in development mode

```bash
npm run dev
```

The server starts at `http://localhost:3000`.

## Seeding the database

To populate the database with sample data (a fund, an investor, and an investment):

```bash
npm run seed
```

This inserts the following records (idempotent — safe to run multiple times):

| Entity     | Name / ID                              |
| ---------- | -------------------------------------- |
| Fund       | Titanbay Growth Fund III               |
| Investor   | CalPERS                                |
| Investment | $75,000,000 from CalPERS into the fund |

## API Documentation

### Routes

GET /funds
GET /funds/{id}
GET /funds/{fund_id}/investments
PUT /funds
POST /funds
POST /funds/{fund_id}/investments
GET /investors
POST /investors

The OpenAPI specification is available in [swagger.yaml](swagger.yaml).

You can explore it interactively by pasting the file contents into [Swagger Editor](https://editor.swagger.io)

````

## Running tests

```bash
npm test
````
