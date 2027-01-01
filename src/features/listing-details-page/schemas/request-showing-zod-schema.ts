import { z } from "zod";

export const requestShowingFormSchema = z.object({
  name: z.string(),
  phone: z.string().min(7, "Enter a valid phone number"),
  note: z.string().optional(),
});

export type requestShowingFormInput = z.infer<typeof requestShowingFormSchema>;
export type partialRequestShowingFormInput = Partial<
  z.infer<typeof requestShowingFormSchema>
>;
