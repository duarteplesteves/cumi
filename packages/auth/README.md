# @shopping-list/auth

Authentication package for Shopping List using Better-Auth.

## Features

- **Email/Password Authentication** - Traditional username and password login
- **Magic Link Authentication** - Passwordless authentication via email (uses `@shopping-list/email`)
- **Google OAuth** - Sign in with Google
- **Expo Support** - Mobile authentication for React Native

## Configuration

### Environment Variables

Add to `apps/server/.env`:

```bash
# Better-Auth
BETTER_AUTH_SECRET=your_secret_key_here
BETTER_AUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email (for magic links)
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=noreply@yourdomain.com
```

See `@shopping-list/email` package for email configuration details.

## Usage

### Magic Link Authentication

Magic links can be requested via the Better-Auth API:

```bash
POST /api/auth/magic-link
Content-Type: application/json

{
  "email": "user@example.com"
}
```

The user will receive an email with a magic link that signs them in automatically.

### Email/Password Authentication

```bash
# Sign up
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe"
}

# Sign in
POST /api/auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}
```

## Security Notes

- Magic links expire after 10 minutes (configurable)
- Links are single-use only
- Passwords are hashed using Bun's built-in password hashing
- Sessions expire after 7 days
- Always use HTTPS in production
- Consider rate limiting authentication requests
