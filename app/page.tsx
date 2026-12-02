import { getCmsData, isOfferActive } from "@/lib/store";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCmsData();
  const activeOffers = cms.offers.filter(
    (offer) => offer.featuredOnHome !== false && isOfferActive(offer)
  );

  return <HomeClient cms={cms} activeOffers={activeOffers} />;
}
