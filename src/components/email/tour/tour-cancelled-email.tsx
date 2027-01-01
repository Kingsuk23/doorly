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

interface TourCancelledEmailProps {
  recipientName: string;
  propertyTitle: string;
  tourType: "virtual" | "in-person";
  date: string;
  time: string;
  propertyUrl: string;
}

const TourCancelledEmail = ({
  recipientName,
  propertyTitle,
  tourType,
  date,
  time,
  propertyUrl,
}: TourCancelledEmailProps) => (
  <Tailwind config={{ presets: [pixelBasedPreset] }}>
    <Html lang="en">
      <Head />
      <Preview>
        Your tour of {propertyTitle} on {date} was cancelled
      </Preview>
      <Body className="bg-zinc-100 font-sans">
        <Container className="mx-auto my-10 max-w-120 rounded-lg bg-white p-8">
          <Heading className="m-0 mb-4 text-xl text-zinc-900">
            Your tour has been cancelled
          </Heading>
          <Text className="text-sm leading-6 text-zinc-700">
            Hi {recipientName},
          </Text>
          <Text className="text-sm leading-6 text-zinc-700">
            The following tour will no longer take place.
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
              href={propertyUrl}
              className="box-border rounded-md bg-zinc-900 px-5 py-3 text-sm text-white no-underline"
            >
              Book another time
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

TourCancelledEmail.PreviewProps = {
  recipientName: "Alex",
  propertyTitle: "Sunny 2-bed apartment",
  tourType: "in-person",
  date: "Tue, Jan 12, 2027",
  time: "10:00 AM – 10:30 AM",
  propertyUrl: "https://example.com/listings/123",
} satisfies TourCancelledEmailProps;

export default TourCancelledEmail;
