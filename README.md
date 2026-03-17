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

To populate the database with sample data (a business, an admin, a user, staff, treatments, and a booking):

```bash
npm run seed
```

## API Documentation

### Routes (examples)

Admin routes:
- POST /admin/business
- GET /admin/business
- POST /admin/staff
- GET /admin/staff
- POST /admin/treatment-category
- POST /admin/treatment

User routes:
- GET /user/business
- GET /user/staff/{business_id}
- GET /user/treatment-category/{business_id}
- GET /user/treatments/{category_id}

Staff routes:
- GET /staff/business
- GET /staff/treatment-category
- GET /staff/treatment
- GET /staff/bookings/{business_id}

The OpenAPI specification is available in [swagger.yaml](swagger.yaml).

You can explore it interactively by pasting the file contents into [Swagger Editor](https://editor.swagger.io)

````

## Running tests

```bash
npm test
````
