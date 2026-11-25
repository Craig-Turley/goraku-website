// Remove template-string indentation without flattening nested Markdown content.
export function dedentMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n")
  const nonEmptyLines = lines.filter((line) => line.trim().length > 0)
  if (nonEmptyLines.length === 0) return ""

  const indentation = Math.min(
    ...nonEmptyLines.map((line) => line.match(/^[\t ]*/)?.[0].length ?? 0)
  )

  return lines
    .map((line) => (line.trim() ? line.slice(indentation) : ""))
    .join("\n")
    .replace(/^\n+|\n+$/g, "")
}
