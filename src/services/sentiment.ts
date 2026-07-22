import { ai } from "@/lib/ai";

export async function analyzeSentiment(
  text: string
) {
  try {
    const response =
      await ai.chat.completions.create({
        model:
          "meta-llama/llama-3.1-8b-instruct",

        messages: [
          {
            role: "system",
            content:
              "Analyze customer feedback. Respond only with Positive, Neutral or Negative.",
          },
          {
            role: "user",
            content: text,
          },
        ],
      });

    const result =
      response.choices[0]
        ?.message?.content
        ?.trim();

    return result || "Neutral";
  } catch {
    return "Neutral";
  }
}

export async function generateBusinessReport(
  feedback: any[]
) {
  try {
    const reviews =
      feedback
        .map(
          (item) =>
            item.text_feedback
        )
        .join("\n");

    const response =
      await ai.chat.completions.create({
        model:
          "meta-llama/llama-3.1-8b-instruct",

        messages: [
          {
            role: "system",
            content: `
You are a business consultant.

Analyze customer feedback and provide:

1. Overall customer sentiment
2. Main strengths
3. Main complaints
4. Business improvement suggestions
5. Growth recommendations

Keep response under 500 words.
`,
          },

          {
            role: "user",
            content: reviews,
          },
        ],
      });

    return (
      response.choices[0]
        ?.message?.content ||
      "No report available."
    );
  } catch {
    return "Report generation failed.";
  }
}