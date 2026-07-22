import {
  Body,
  Container,
  Heading,
  Html,
  Section,
  Text,
} from "@react-email/components";

interface Props {
  business: string;
  rating: number;
  review: string;
}

export default function NegativeReviewEmail({
  business,
  rating,
  review,
}: Props) {
  return (
    <Html>

      <Body
        style={{
          background: "#f8fafc",
          fontFamily: "Arial",
        }}
      >

        <Container
          style={{
            background: "#fff",
            padding: 40,
            borderRadius: 12,
          }}
        >

          <Heading>

            New Negative Review

          </Heading>

          <Text>

            Hello {business},

          </Text>

          <Section>

            <Text>

              Rating: {rating}/5

            </Text>

            <Text>

              {review}

            </Text>

          </Section>

          <Text>

            We recommend reviewing this feedback promptly to maintain customer satisfaction.

          </Text>

          <Text>

            — VoiceLift AI

          </Text>

        </Container>

      </Body>

    </Html>
  );
}