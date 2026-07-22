import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Section,
} from "@react-email/components";

interface Props {
  businessName: string;
  score: number;
  rating: number;
  total: number;
  recommendations: string[];
}

export default function WeeklyReportEmail({
  businessName,
  score,
  rating,
  total,
  recommendations,
}: Props) {
  return (
    <Html>
      <Head />

      <Body
        style={{
          backgroundColor: "#f8fafc",
          fontFamily: "Arial",
        }}
      >
        <Container
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "12px",
          }}
        >
          <Heading>
            Weekly Business Report
          </Heading>

          <Text>
            Hello {businessName},
          </Text>

          <Section>

            <Text>

              Business Health Score

            </Text>

            <Heading>

              {score}/100

            </Heading>

            <Text>

              Average Rating: {rating}

            </Text>

            <Text>

              Total Reviews: {total}

            </Text>

          </Section>

          <Heading
            as="h3"
          >
            AI Recommendations
          </Heading>

          {recommendations.map((item, index) => (
            <Text key={index}>
              • {item}
            </Text>
          ))}

          <Text
            style={{
              marginTop: 40,
            }}
          >
            Thank you for choosing VoiceLift AI.
          </Text>

        </Container>

      </Body>

    </Html>
  );
}