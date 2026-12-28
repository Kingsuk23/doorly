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
