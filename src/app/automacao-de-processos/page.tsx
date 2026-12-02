import { automacaoPage } from "@/content/service-pages";
import { ServiceLandingPage, servicePageMetadata } from "@/components/layout/ServiceLandingPage";

export const metadata = servicePageMetadata(automacaoPage);

export default function AutomacaoDeProcessosPage() {
  return <ServiceLandingPage page={automacaoPage} />;
}
