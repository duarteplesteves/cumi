import { env } from "@cumi/env/server";
import { Resend } from "resend";

export const resend = new Resend(env.AUTH_RESEND_KEY);

export const EMAIL_FROM = env.RESEND_EMAIL_SENDER;
