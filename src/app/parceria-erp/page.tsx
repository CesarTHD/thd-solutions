import { parceriaPage } from "@/content/service-pages";
import { ServiceLandingPage, servicePageMetadata } from "@/components/layout/ServiceLandingPage";

export const metadata = servicePageMetadata(parceriaPage);

export default function ParceriaErpPage() {
  return <ServiceLandingPage page={parceriaPage} />;
}
