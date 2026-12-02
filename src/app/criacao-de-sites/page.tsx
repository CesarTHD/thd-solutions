import { sitesPage } from "@/content/service-pages";
import { ServiceLandingPage, servicePageMetadata } from "@/components/layout/ServiceLandingPage";

export const metadata = servicePageMetadata(sitesPage);

export default function CriacaoDeSitesPage() {
  return <ServiceLandingPage page={sitesPage} />;
}
