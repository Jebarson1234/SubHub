# Subscription Management Hub

A comprehensive MERN stack web application designed to track and manage recurring SaaS subscriptions. 

The project features a premium, SaaS-inspired user interface with a cohesive dark slate visual theme, robust UI components for searching and notifications, currency formatting (Rupee), and automated subscription billing date calculations.

## Project Structure

This repository is organized as a monorepo containing:

- **[`frontend/`](./frontend)**: A React application built with Vite and Tailwind CSS.
- **[`backend/`](./backend)**: An Express.js and Node.js REST API utilizing MongoDB and Stripe integrations.

## Quick Start

You can easily install dependencies and run both the frontend and backend concurrently from the root directory.

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas connection string.
- Valid `.env` files in `backend/` and `frontend/` as required.

### Global Installation

To install all necessary node modules for both the top-level repo, backend, and frontend, run:

```bash
npm install
npm run install:all
```

### Running the Full Stack

To spin up the backend server and frontend development server concurrently:

```bash
npm run dev
```

### Individual Service Commands

You can also run services individually using root scripts:
- **`npm run server`**: Starts only the backend Express server.
- **`npm run client`**: Starts only the frontend Vite dev server.

## Full Documentation

Please refer to the specific documentation for each part of the application for setup and structural details:

- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)
