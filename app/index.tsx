import { configs } from "@/lib/env";
import { Redirect } from "expo-router";

export default function IndexRedirect() {
  return <Redirect href={configs.bypassAuth ? "/(tabs)" : "/sign-in"} />;
}


