import { render } from "@react-email/components";
import type { JSXElementConstructor, ReactElement } from "react";
import { EMAIL_FROM, resend } from "./resend";

type SendEmailOptions = {
  to: string | string[];
  subject: string;
  template: ReactElement<unknown, string | JSXElementConstructor<unknown>>;
  from?: string;
};

export async function sendEmail({
  to,
  subject,
  template,
  from = EMAIL_FROM,
}: SendEmailOptions) {
  try {
    const html = await render(template);

    const { data, error } = await resend.emails.send({
      from,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Failed to send email:", error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log("Email sent successfully:", data?.id);
    return data;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}
