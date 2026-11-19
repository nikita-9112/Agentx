export const CODING_INTENTS = [
  "CODE_GENERATION",
  "CODE_REVIEW",
  "CODE_EXPLANATION",
  "DEBUGGING",
  "OPTIMIZATION",
  "CONVERSION",
  "DOCUMENTATION",
];

export const classifyCodingIntent = async (model, userPrompt) => {
  const prompt = `
You are a strict intent classifier for a coding assistant.

Classify the user's request into exactly one of the following categories:

${CODING_INTENTS.join("\n")}

Definitions:

CODE_GENERATION:
Create new code, applications, components, projects, or features.

CODE_REVIEW:
Analyze existing code for bugs, security, quality, or best practices.

CODE_EXPLANATION:
Explain code, programming concepts, or how code works.

DEBUGGING:
Find and fix errors, exceptions, incorrect behavior, or broken code.

OPTIMIZATION:
Improve performance, complexity, efficiency, or code quality without changing intended behavior.

CONVERSION:
Convert code from one language, framework, or format into another.

DOCUMENTATION:
Create README, documentation, comments, API docs, or technical documentation.

Important:
- Return exactly one category.
- Do not explain your answer.
- Do not return markdown.
- Do not return anything except the category.

User request:
${userPrompt}
`;

  const response = await model.invoke(prompt);

  const intent = response.content
    .toString()
    .trim()
    .toUpperCase();

  if (CODING_INTENTS.includes(intent)) {
    return intent;
  }

  // Safe fallback
  return "CODE_EXPLANATION";
};