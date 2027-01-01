import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Tailwind,
  Text,
  pixelBasedPreset,
} from "react-email";

interface AgentExitEmailProps {
  ownerName: string;
  agentName: string;
  propertyTitle: string;
}

const AgentExitEmail = ({
  ownerName,
  agentName,
  propertyTitle,
}: AgentExitEmailProps) => (
  <Tailwind config={{ presets: [pixelBasedPreset] }}>
    <Html lang="en">
      <Head />
      <Preview>
        {agentName} is no longer an agent for {propertyTitle}
      </Preview>
      <Body className="bg-zinc-100 font-sans">
        <Container className="mx-auto my-10 max-w-120 rounded-lg bg-white p-8">
          <Heading className="m-0 mb-4 text-xl text-zinc-900">
            An agent has left your property
          </Heading>
          <Text className="text-sm leading-6 text-zinc-700">
            Hi {ownerName},
          </Text>
          <Text className="text-sm leading-6 text-zinc-700">
            <strong>{agentName}</strong> is no longer an agent for{" "}
            <strong>{propertyTitle}</strong> and can no longer manage it.
          </Text>
          <Text className="text-sm leading-6 text-zinc-700">
            You can invite another agent from your property dashboard.
          </Text>
          <Hr className="border-zinc-200" />
          <Text className="text-xs text-zinc-400">
            You received this email because you own this property.
          </Text>
        </Container>
      </Body>
    </Html>
  </Tailwind>
);

AgentExitEmail.PreviewProps = {
  ownerName: "Alex",
  agentName: "Sam Lee",
  propertyTitle: "Sunny 2-bed apartment",
} satisfies AgentExitEmailProps;

export default AgentExitEmail;
