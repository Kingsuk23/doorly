# Doorly: Real Estate Platform

Live demo: https://doorly-hazel.vercel.app

## Features

- Email authentication with verification and password reset
- Role-based access for users and agents
- Multi-step property and listing creation with image uploads
- Property search with filters, sorting and map view
- Tour booking, favorites and saved searches
- Agent invitations and real-time notifications
- Redis caching and API rate limiting

## Tech Stack

Next.js, React, TypeScript, PostgreSQL, Drizzle ORM, BetterAuth,
Upstash Redis, Inngest, Pusher, ImageKit, Geoapify, Nodemailer

## Run Locally

1. `pnpm install`
2. Copy `.env.example` to `.env` and add your values
3. Set up the database: `pnpm drizzle-kit push`
4. Seed sample data: pnpm db:seed
5. `pnpm dev`

## Screenshot

<img width="1267" height="718" alt="image" src="https://github.com/user-attachments/assets/924dc1da-1349-4fe0-b247-2d9f4f8899ba" />
<img width="1265" height="718" alt="image" src="https://github.com/user-attachments/assets/58b11ab3-0b19-4140-ac13-0f60dd6be587" />
<img width="1266" height="718" alt="image" src="https://github.com/user-attachments/assets/45519944-632c-40bb-be9d-1406c3eb29d5" />
<img width="1267" height="720" alt="image" src="https://github.com/user-attachments/assets/cc37eca5-cfe7-4dc9-a5e6-d81f0e8f6850" />




