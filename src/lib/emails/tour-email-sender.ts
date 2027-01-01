import { transporter } from "../nodemailer";
import { render } from "react-email";
import { tourType } from "@/features/listing-details-page/schemas/tour-zod-schema";
import TourBookedEmail from "@/components/email/tour/tour-booked-email";
import TourCancelledEmail from "@/components/email/tour/tour-cancelled-email";

export const bookTourEmailSender = async ({
  date,
  propertyTitle,
  propertyUrl,
  recipientName,
  time,
  tourType,
  virtualLink,
  to,
}: tourType) => {
  const html = await render(
    TourBookedEmail({
      date,
      propertyTitle,
      propertyUrl,
      recipientName,
      time,
      tourType,
      virtualLink,
      to,
    }),
  );

  const { error } = await transporter.sendMail({
    from: "doorly <noreply@doorly.com>",
    to,
    subject: "Booked tour",
    html,
  });

  if (error) {
    console.error("[booked tour] email send failed", error);
    throw new Error("Failed to send book tour email");
  }
};

export const bookCancelEmailSender = async ({
  date,
  propertyTitle,
  propertyUrl,
  recipientName,
  time,
  tourType,
  to,
}: tourType) => {
  const html = await render(
    TourCancelledEmail({
      date,
      propertyTitle,
      propertyUrl,
      recipientName,
      time,
      tourType,
    }),
  );

  const { error } = await transporter.sendMail({
    from: "doorly <noreply@doorly.com>",
    to,
    subject: "Cancel tour",
    html,
  });

  if (error) {
    console.error("[booked cancel] email send failed", error);
    throw new Error("Failed to send cancel tour email");
  }
};
