# Subscription Management Hub - Backend

This is the backend server for the Subscription Management Hub, handling authentication, subscription management, and payment processor integrations.

## Features

- **Authentication**: Secure JWT-based user authentication using `bcryptjs` and `jsonwebtoken`.
- **Database**: MongoDB integration via `mongoose` for storing users and subscriptions.
- **RESTful API**: Express.js based API endpoints.
- **Payment Processing**: Verifies Stripe API integration.
- **Environment Management**: Secure configuration using `dotenv`.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT, bcryptjs
- **Payment API**: Stripe API
- **Middleware**: CORS

## Getting Started

### Prerequisites

Ensure you have Node.js installed and access to a MongoDB instance.
You will need to set up a `.env` file in the `backend` directory containing your environment variables:
- `MONGO_URI`
- `JWT_SECRET`
- `STRIPE_SECRET_KEY`

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the backend server:
```bash
node index.js
```
