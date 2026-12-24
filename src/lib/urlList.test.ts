import { describe, expect, it } from "vitest";
import { parseUrlList } from "./urlList";

describe("parseUrlList", () => {
  it("reads one url per line, keeping order and skipping blank lines", () => {
    expect(parseUrlList("https://a.com/x?y=1\r\n\r\n  b.com  \nhttp://c.com\n")).toEqual({
      urls: ["https://a.com/x?y=1", "https://b.com", "http://c.com"],
      invalid: [],
    });
  });

  it("separates lines that are not http or https urls", () => {
    expect(parseUrlList("My links\njavascript:alert(1)\nfile:///C:/a.txt\na.com")).toEqual({
      urls: ["https://a.com"],
      invalid: ["My links", "javascript:alert(1)", "file:///C:/a.txt"],
    });
  });

  it("returns nothing for empty text", () => {
    expect(parseUrlList(" \n\n")).toEqual({ urls: [], invalid: [] });
  });
});
