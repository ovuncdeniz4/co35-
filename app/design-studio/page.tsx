import type { Metadata } from "next";
import { ServiceView } from "@/components/ServiceView";
import { getService } from "@/lib/services";

const service = getService("design-studio")!;

export const metadata: Metadata = {
  title: "Design Studio",
  description: service.description,
};

export default function DesignStudioPage() {
  return <ServiceView service={service} />;
}
