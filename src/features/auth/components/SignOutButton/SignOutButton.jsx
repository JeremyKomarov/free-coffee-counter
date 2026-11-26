"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import { signOut } from "../../services/authService";

export default function SignOutButton() {
  const router = useRouter();

  async function handleClick() {
    try {
      await signOut();
    } finally {
      router.replace("/login");
      router.refresh();
    }
  }

  return (
    <Button variant="ghost" size="sm" icon={LogOut} iconOnly onClick={handleClick} title="Sign out">
      Sign out
    </Button>
  );
}
