"use client";
import { LogOutIcon } from "lucide-react";
import { DropdownMenuItem } from "./ui/dropdown-menu";
import { signOut } from "@/app/lib/auth/auth";

export async function SignOutBtn() {
  return (
    <DropdownMenuItem
      variant="destructive"
      onClick={async () => await signOut()}
    >
      <LogOutIcon />
    </DropdownMenuItem>
  );
}
