import { db } from "@/db";
import {
  existPropertyEmail,
  inngest,
  invitePush,
  tourBookedEmail,
  tourCancelledEmail,
} from "./inngest-client";
import { agentInviteEmailSender } from "../emails/send-agent-invite-email";
import { dateFormatter } from "../date-formatter";
import { agentExistEmailSender } from "../emails/property-exist-email-sender";
import {
  bookCancelEmailSender,
  bookTourEmailSender,
} from "../emails/tour-email-sender";
import TourCancelledEmail from "@/components/email/tour/tour-cancelled-email";

export const sendAgentInviteEmail = inngest.createFunction(
  {
    id: "send-agent-invite-email",
    retries: 3,
    triggers: [invitePush],
  },
  async ({ event, step }) => {
    const { inviteId } = event.data;

    const invite = await step.run("load-invite", () => {
      return db.query.propertyAgentInvite.findFirst({
        where: { id: inviteId },
        with: {
          property: {
            with: {
              propertyType: true,
              address: {
                with: { city: { with: { state: true } } },
              },
            },
          },
          agentUser: true,
          owner: true,
        },
      });
    });

    if (!invite || invite.status !== "pending") return;

    const agentEmail = invite.agentUser?.email;
    if (!agentEmail) return;

    const address = invite.property.address;
    const city = address?.city;

    const propertyLabel = [
      invite.property.propertyType?.name,
      city && `in ${city.name}`,
    ]
      .filter(Boolean)
      .join(" ");

    const propertyAddress = [
      address?.streetLine1,
      city?.name,
      city?.state?.name,
    ]
      .filter(Boolean)
      .join(", ");

    await step.run("send-email", () =>
      agentInviteEmailSender({
        to: agentEmail,
        agentName: invite.agentUser?.name,
        ownerName: invite.owner.name,
        propertyLabel,
        propertyAddress,
        ownerMessage: invite.message ?? undefined,
        expiryDate: dateFormatter.format(new Date(invite.expiresAt)),
        logoUrl: `${invite.owner.image}`,
      }),
    );
  },
);

export const sendExistPropertyEmail = inngest.createFunction(
  {
    id: "send-exist-property-email",
    retries: 3,
    triggers: [existPropertyEmail],
  },
  async ({ event, step }) => {
    const { propertyId, agentName, propertyTitle } = event.data;

    const user = await step.run("exist-property", async () => {
      const findOwner = await db.query.propertyMember.findFirst({
        where: { propertyId, role: "owner" },
      });

      return db.query.user.findFirst({
        where: { id: findOwner?.userId ?? "" },
      });
    });

    await step.run("send-exit-email", () =>
      agentExistEmailSender({
        to: user?.email ?? "",
        ownerName: user?.name ?? "",
        propertyTitle,
        agentName,
      }),
    );
  },
);

export const sendTourBookEmail = inngest.createFunction(
  {
    id: "send-tour-book-email",
    retries: 3,
    triggers: [tourBookedEmail],
  },
  async ({ event, step }) => {
    const {
      date,
      propertyUrl,
      recipientName,
      time,
      propertyTitle,
      tourType,
      virtualLink,
      to,
    } = event.data;

    await step.run("send-book-tour-email", () =>
      bookTourEmailSender({
        date,
        propertyUrl,
        recipientName,
        time,
        propertyTitle,
        tourType,
        virtualLink,
        to,
      }),
    );
  },
);

export const sendTourCancelEmail = inngest.createFunction(
  {
    id: "send-tour-cancel-email",
    retries: 3,
    triggers: [tourCancelledEmail],
  },
  async ({ event, step }) => {
    const {
      date,
      propertyUrl,
      recipientName,
      time,
      propertyTitle,
      tourType,
      virtualLink,
      to,
    } = event.data;

    await step.run("send-book-tour-email", () =>
      bookCancelEmailSender({
        date,
        propertyUrl,
        recipientName,
        time,
        propertyTitle,
        tourType,
        virtualLink,
        to,
      }),
    );
  },
);
