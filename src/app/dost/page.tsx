import type { Metadata } from "next";
import DostClient from "./DostClient";

export const metadata: Metadata = {
  title: "DOST Student Portal",
  description: "Access the Vidyabhumi DOST student portal for learning support and course resources.",
};

export default function DostPage() {
  return <DostClient />;
}
