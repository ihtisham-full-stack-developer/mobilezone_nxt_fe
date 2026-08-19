import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

/** App entry — send visitors to login until a session exists. */
export default function Home() {
  redirect(ROUTES.login);
}
