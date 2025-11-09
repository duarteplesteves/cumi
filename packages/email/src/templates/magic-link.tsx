import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
// biome-ignore lint/correctness/noUnusedImports: React
import React from "react";

type MagicLinkEmailProps = {
  magicLink: string;
  email: string;
};

export const MagicLinkEmail = ({ magicLink, email }: MagicLinkEmailProps) => (
  <Html>
    <Head />
    <Preview>Your magic link to sign in</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Sign in to Shopping List</Heading>
        <Text style={text}>
          Click the button below to sign in to your account. This link will
          expire in 10 minutes.
        </Text>
        <Section style={buttonContainer}>
          <Button href={magicLink} style={button}>
            Sign In
          </Button>
        </Section>
        <Text style={text}>Or copy and paste this URL into your browser:</Text>
        <Text style={link}>{magicLink}</Text>
        <Text style={footer}>
          This email was sent to {email}. If you didn't request this email, you
          can safely ignore it.
        </Text>
      </Container>
    </Body>
  </Html>
);

MagicLinkEmail.PreviewProps = {
  magicLink: "https://example.com/api/auth/magic-link/verify?token=abc123",
  email: "user@example.com",
} as MagicLinkEmailProps;

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "40px 0",
  padding: "0 24px",
};

const text = {
  color: "#333",
  fontSize: "16px",
  lineHeight: "26px",
  margin: "16px 0",
  padding: "0 24px",
};

const buttonContainer = {
  padding: "27px 0 27px",
};

const button = {
  backgroundColor: "#5469d4",
  borderRadius: "4px",
  color: "#fff",
  fontSize: "16px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  width: "200px",
  padding: "12px 0",
  margin: "0 auto",
};

const link = {
  color: "#5469d4",
  fontSize: "14px",
  textDecoration: "underline",
  wordBreak: "break-all" as const,
  padding: "0 24px",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
  padding: "0 24px",
  marginTop: "32px",
};
