// /auctions redirects to /our-services/auction-services
import { redirect } from "next/navigation";
export default function AuctionsRedirect() {
  redirect("/our-services/auction-services");
}
