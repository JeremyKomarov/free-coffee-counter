import AppShell from "@/shared/components/AppShell/AppShell";
import SignOutButton from "@/features/auth/components/SignOutButton/SignOutButton";

export default function MainLayout({ children }) {
  return <AppShell footer={<SignOutButton />}>{children}</AppShell>;
}
