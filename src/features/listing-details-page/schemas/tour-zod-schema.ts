import z from "zod";

export const tourSchema = z.object({
  recipientName: z.string(),
  propertyTitle: z.string(),
  tourType: z.enum(["virtual", "in-person"]),
  date: z.string(),
  time: z.string(),
  propertyUrl: z.string(),
  virtualLink: z.string().nullable(),
  to: z.email(),
});

export type tourType = z.infer<typeof tourSchema>;
