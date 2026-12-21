import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact KIVO Technologies",
  description: "Contact KIVO Technologies in Kenya about software, business systems, IT support and networking requirements.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
