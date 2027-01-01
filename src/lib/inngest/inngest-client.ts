import { inngestExistPropertyEmailSchema } from "@/features/agent/schema/inngest-exist-property-email-schema";
import { inngestInviteIdSchema } from "@/features/invities/schemas/zod-invite-schemas";
import { eventType, Inngest } from "inngest";

export const inngest = new Inngest({
  id: "doorly",
});

export const invitePush = eventType("invite/created", {
  schema: inngestInviteIdSchema,
});

export const existPropertyEmail = eventType("exist_property/create", {
  schema: inngestExistPropertyEmailSchema,
});
