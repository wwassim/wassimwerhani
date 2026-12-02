import MarkdownIt from "markdown-it";

const parser = new MarkdownIt();

export function renderMarkdown(source: string): string {
  return parser.render(source);
}
