import { normalizeUrl } from "./factory";
import { isWebUrl } from "./schema";

export type UrlList = { urls: string[]; invalid: string[] };

export function parseUrlList(text: string): UrlList {
  const lines = text
    .split(/\r\n|\r|\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return {
    urls: lines.map(normalizeUrl).filter(isWebUrl),
    invalid: lines.filter((line) => !isWebUrl(normalizeUrl(line))),
  };
}
