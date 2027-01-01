import { serve } from "inngest/next";

import {
  sendAgentInviteEmail,
  sendExistPropertyEmail,
  sendTourBookEmail,
  sendTourCancelEmail,
} from "@/lib/inngest/function";
import { inngest } from "@/lib/inngest/inngest-client";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    sendAgentInviteEmail,
    sendExistPropertyEmail,
    sendTourBookEmail,
    sendTourCancelEmail,
  ],
});
