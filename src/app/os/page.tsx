import CommandCenter from "@/components/CommandCenter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agency OS — AEclipse Creative Agency",
  description: "Internal One-Man Agency Operating System for Outreach, Content Studio & Delivery",
};

export default function AgencyOSPage() {
  return <CommandCenter />;
}
