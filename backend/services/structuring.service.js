/**
 * Accessibility-first lesson structuring
 * --------------------------------------
 * - No AI
 * - Rule-based
 * - Optimized for screen readers
 */

exports.structureLesson = (rawContent) => {
  if (!rawContent || typeof rawContent !== "string") {
    return [];
  }

  const sections = [];
  const paragraphs = rawContent
    .split("\n")
    .map(p => p.trim())
    .filter(p => p.length > 0);

  let order = 1;

  paragraphs.forEach((para) => {
    // Break long paragraphs into sentences
    const sentences = para
      .split(".")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    // Decide section title
    let title = "Key Concept";
    if (sentences[0].length < 60) {
      title = sentences[0];
    }

    sections.push({
      title: title,
      content: sentences.join(". ") + ".",
      order: order++,
    });
  });

  return sections;
};
