import type { Metadata } from "next";
import { ServiceView } from "@/components/ServiceView";
import { getService } from "@/lib/services";

const service = getService("property-maintenance")!;

export const metadata: Metadata = {
  title: "Property Maintenance",
  description: service.description,
};

export default function PropertyMaintenancePage() {
  return <ServiceView service={service} />;
}
