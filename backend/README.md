# Paisley Christmas Markets – Person B Backend

Backend proof-of-concept for CW2. Stack: Node.js, Express, PostgreSQL, JWT.

## Requirements
- Node.js 20 or later
- PostgreSQL database (local PostgreSQL or hosted Neon)
- Postman or Thunder Client for API testing

## Setup
1. Open this folder in VS Code.
2. Open a terminal in the project root.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
6. Run `npm run db:init`.
7. Run `npm run db:seed`.
8. Run `npm run dev`.
9. Visit `https://paisley-christmas-market.onrender.com/api/health`.

## API endpoints

### Public
- `GET /api/health`
- `GET /api/stalls`
- `GET /api/stalls/:id`
- `GET /api/events`
- `POST /api/applications`

### Admin – send `Authorization: Bearer YOUR_JWT_TOKEN`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/admin/dashboard`
- `GET /api/applications`
- `GET /api/applications?status=pending`
- `PATCH /api/applications/:id/status`
- `POST /api/stalls`
- `PUT /api/stalls/:id`
- `DELETE /api/stalls/:id`
- `POST /api/events`
- `PUT /api/events/:id`
- `DELETE /api/events/:id`

## Example application body
```json
{
  "business_name": "North Star Crafts",
  "contact_name": "Alex Taylor",
  "email": "alex@example.com",
  "phone": "07123456789",
  "category": "Crafts",
  "stall_type": "Standard",
  "description": "Handmade seasonal decorations."
}
```

## Example login body
```json
{
  "email": "admin@example.com",
  "password": "ChangeThisPassword123!"
}
```

## Important
- Never commit `.env` to GitHub.
- Replace the example admin password before deployment.
- Use HTTPS and a strong random JWT secret in production.
- Restrict `CLIENT_ORIGIN` to the actual deployed frontend URL.
- The application form is a proof-of-concept and should be extended with stronger validation, consent/privacy wording, and abuse protection before real-world use.
