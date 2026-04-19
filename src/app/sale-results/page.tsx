// /sale-results redirects to /results
import { redirect } from "next/navigation";
export default function SaleResultsRedirect() {
  redirect("/results");
}
