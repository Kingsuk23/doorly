import { transporter } from "../nodemailer";
import { render } from "react-email";
import AgentExitEmail from "@/components/email/property/agent-exit-email";

type agentExitsEmailSenderParams = {
  ownerName: string;
  agentName: string;
  propertyTitle: string;
  to: string;
};

export const agentExistEmailSender = async ({
  ownerName,
  agentName,
  propertyTitle,
  to,
}: agentExitsEmailSenderParams) => {
  const html = await render(
    AgentExitEmail({
      ownerName,
      agentName,
      propertyTitle,
    }),
  );

  const { error } = await transporter.sendMail({
    from: "doorly <noreply@doorly.com>",
    to,
    subject: "Agent exit",
    html,
  });

  if (error) {
    console.error("[Agent exist] email send failed", error);
    throw new Error("Failed to send agent invite email");
  }
};
