# @shopping-list/email

Email package for Shopping List using Resend and React Email.

## Features

- **Resend Integration** - Fast, reliable email delivery
- **React Email Templates** - Beautiful, responsive email templates built with React
- **Type-safe** - Full TypeScript support
- **Easy to use** - Simple API for sending emails

## Setup

### 1. Get a Resend API Key

1. Sign up at [resend.com](https://resend.com)
2. Create an API key in your dashboard
3. (Optional) Add and verify your domain for production use

### 2. Configure Environment Variables

Add to `apps/server/.env`:

```bash
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=noreply@yourdomain.com  # Use onboarding@resend.dev for testing
```

## Usage

### Sending Emails

```typescript
import { sendEmail, MagicLinkEmail } from "@shopping-list/email";

await sendEmail({
  to: "user@example.com",
  subject: "Sign in to Shopping List",
  template: MagicLinkEmail({
    magicLink: "https://example.com/verify?token=abc123",
    email: "user@example.com",
  }),
});
```

### Using the Resend Client Directly

```typescript
import { resend, EMAIL_FROM } from "@shopping-list/email";
import { render } from "@react-email/components";

const html = await render(MyEmailTemplate({ props }));

await resend.emails.send({
  from: EMAIL_FROM,
  to: "user@example.com",
  subject: "My Subject",
  html,
});
```

## Available Templates

### MagicLinkEmail

Passwordless authentication email with a magic link.

```typescript
<MagicLinkEmail
  magicLink="https://example.com/verify?token=abc123"
  email="user@example.com"
/>
```

## Development

### Preview Email Templates

To preview all email templates in the browser:

```bash
cd packages/email
bun dev
```

This starts the React Email development server at `http://localhost:3000`.

### Export Email Templates as HTML

To export templates as static HTML files:

```bash
cd packages/email
bun export
```

## Creating New Email Templates

1. Create a new file in `src/templates/`:

```tsx
// src/templates/welcome.tsx
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
} from "@react-email/components";

interface WelcomeEmailProps {
  name: string;
}

export const WelcomeEmail = ({ name }: WelcomeEmailProps) => (
  <Html>
    <Head />
    <Preview>Welcome to Shopping List!</Preview>
    <Body>
      <Container>
        <Heading>Welcome, {name}!</Heading>
        <Text>Thanks for joining Shopping List.</Text>
      </Container>
    </Body>
  </Html>
);

WelcomeEmail.PreviewProps = {
  name: "John Doe",
} as WelcomeEmailProps;

export default WelcomeEmail;
```

2. Export it from `src/index.ts`:

```typescript
export { WelcomeEmail } from "./templates/welcome";
```

3. Use it in your code:

```typescript
import { sendEmail, WelcomeEmail } from "@shopping-list/email";

await sendEmail({
  to: "user@example.com",
  subject: "Welcome to Shopping List!",
  template: WelcomeEmail({ name: "John" }),
});
```

## Resources

- [Resend Documentation](https://resend.com/docs)
- [React Email Documentation](https://react.email/docs)
- [React Email Components](https://react.email/docs/components/html)
