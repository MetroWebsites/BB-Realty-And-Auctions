// Redirect /contact to /contact-us
import { redirect } from "next/navigation";
export default function ContactRedirect() {
  redirect("/contact-us");
}
