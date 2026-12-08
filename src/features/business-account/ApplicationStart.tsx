// coding-standard: maintained
import { getSignedInName } from "@/lib/session";
import { getMarkets } from "@/services/markets";
import BusinessApplication from "./BusinessApplication";

/** The application with who is signed in. Wrap in `<Suspense>`: it reads the session cookie. */
export default async function ApplicationStart() {
  const [markets, signedInAs] = await Promise.all([getMarkets(), getSignedInName()]);
  return <BusinessApplication markets={markets} signedInAs={signedInAs} />;
}
