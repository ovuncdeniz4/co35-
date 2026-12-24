import type { Metadata } from "next";
import { ServiceView } from "@/components/ServiceView";
import { getService } from "@/lib/services";

const service = getService("project-delivery")!;

export const metadata: Metadata = {
  title: "Project Delivery",
  description: service.description,
};

export default function ProjectDeliveryPage() {
  return <ServiceView service={service} />;
}
