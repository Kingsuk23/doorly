import { z } from "zod";

export const inngestExistPropertyEmailSchema = z.object({
  propertyId: z.string(),
  propertyTitle: z.string(),
  agentName: z.string(),
});
