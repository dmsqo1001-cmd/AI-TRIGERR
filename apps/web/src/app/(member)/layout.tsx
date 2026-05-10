import { MemberShell } from "@/components/discord/MemberShell";

export default function MemberGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MemberShell>{children}</MemberShell>;
}
