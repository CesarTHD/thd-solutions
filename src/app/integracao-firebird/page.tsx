import { firebirdPage } from "@/content/service-pages";
import { ServiceLandingPage, servicePageMetadata } from "@/components/layout/ServiceLandingPage";

export const metadata = servicePageMetadata(firebirdPage);

export default function IntegracaoFirebirdPage() {
  return <ServiceLandingPage page={firebirdPage} />;
}
