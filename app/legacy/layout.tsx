import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ali Andrei Tanting — Legacy Portfolio",
};

export default function LegacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
