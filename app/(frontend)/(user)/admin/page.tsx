export const instant = false;

import { auth } from "@/app/(backend)/lib/auth";
import Content from "@/components/user/admin/content";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) redirect("/sign-in");

  if (session.user.admin !== true) {
    redirect("/usuario")
  }

  return (
    <>
      <Content />
    </>
  )
}
