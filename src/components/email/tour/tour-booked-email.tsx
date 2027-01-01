import { tourType } from "@/features/listing-details-page/schemas/tour-zod-schema";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
  pixelBasedPreset,
} from "react-email";

const TourBookedEmail = ({
  recipientName,
  propertyTitle,
  tourType,
  date,
  time,
  propertyUrl,
  virtualLink,
}: tourType) => (
  <Tailwind config={{ presets: [pixelBasedPreset] }}>
    <Html lang="en">
      <Head />
      <Preview>
        Your tour of {propertyTitle} is booked for {date}
      </Preview>
      <Body className="bg-zinc-100 font-sans">
        <Container className="mx-auto my-10 max-w-120 rounded-lg bg-white p-8">
          <Heading className="m-0 mb-4 text-xl text-zinc-900">
            Your tour is booked
          </Heading>
          <Text className="text-sm leading-6 text-zinc-700">
            Hi {recipientName},
          </Text>
          <Text className="text-sm leading-6 text-zinc-700">
            Here are the details of your tour.
          </Text>

          <Section className="rounded-md bg-zinc-100 px-4 py-2">
            <Text className="my-2 text-sm font-semibold text-zinc-900">
              {propertyTitle}
            </Text>
            <Text className="my-2 text-sm text-zinc-700">
              {tourType === "virtual" ? "Virtual tour" : "On-site tour"}
            </Text>
            <Text className="my-2 text-sm text-zinc-700">
              {date} · {time}
            </Text>
          </Section>

          <Section className="my-6">
            <Button
              href={
                tourType === "virtual" && virtualLink
                  ? virtualLink
                  : propertyUrl
              }
              className="box-border rounded-md bg-zinc-900 px-5 py-3 text-sm text-white no-underline"
            >
              {tourType === "virtual" && virtualLink
                ? "Join virtual tour"
                : "View property"}
            </Button>
          </Section>

          <Hr className="border-zinc-200" />
          <Text className="text-xs text-zinc-400">
            You received this email because a tour was booked with your email
            address.
          </Text>
        </Container>
      </Body>
    </Html>
  </Tailwind>
);

TourBookedEmail.PreviewProps = {
  recipientName: "Alex",
  propertyTitle: "Sunny 2-bed apartment",
  tourType: "in-person",
  date: "Tue, Jan 12, 2027",
  time: "10:00 AM – 10:30 AM",
  propertyUrl: "https://example.com/listings/123",
};

export default TourBookedEmail;
