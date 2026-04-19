// home-backup redirects to home
import { redirect } from "next/navigation";
export default function HomeBackupRedirect() {
  redirect("/");
}
