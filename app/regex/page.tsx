import type { Metadata } from "next";
import { RegexTool } from "./RegexTool";

export const metadata: Metadata = {
  title: "Regex Explainer — Live Match Highlighting + Plain-English Breakdown",
  description:
    "Test a regular expression against your own text with live match highlighting, plus a plain-English breakdown of every token in the pattern.",
  alternates: { canonical: "/regex" },
};

export default function Page() {
  return <RegexTool />;
}
