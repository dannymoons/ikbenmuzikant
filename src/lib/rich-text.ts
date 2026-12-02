import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";

import type { Profile } from "@/payload-types";

/**
 * Members edit their bio as plain text; Payload stores it as Lexical rich text.
 * One paragraph per non-empty line block, so line breaks survive a round trip.
 */
export function textToLexical(text: string): NonNullable<Profile["bio"]> {
  const paragraphs = text
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return {
    root: {
      type: "root",
      version: 1,
      direction: "ltr",
      format: "",
      indent: 0,
      children: paragraphs.map((block) => ({
        type: "paragraph",
        version: 1,
        direction: "ltr",
        format: "",
        indent: 0,
        textFormat: 0,
        textStyle: "",
        children: [
          {
            type: "text",
            version: 1,
            text: block,
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
          },
        ],
      })),
    },
  } as NonNullable<Profile["bio"]>;
}

export function lexicalToText(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  try {
    return convertLexicalToPlaintext({ data: value as SerializedEditorState }).trim();
  } catch {
    return "";
  }
}
