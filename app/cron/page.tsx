import type { Metadata } from "next";
import { CronTool } from "./CronTool";

export const metadata: Metadata = {
  title: "Cron Expression Visualizer — See Your Schedule on a Calendar",
  description:
    "Paste a cron expression and see the actual calendar dates and next run times it produces. Free cron visualizer with presets and a field reference.",
  alternates: { canonical: "/cron" },
};

export default function Page() {
  return <CronTool />;
}
