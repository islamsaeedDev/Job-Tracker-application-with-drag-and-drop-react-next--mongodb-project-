"use client";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { DropDownMenu } from "./dropdown-menu";
import { useSession } from "@/app/lib/auth/auth-client";

export default function Navbar() {
  const { data: session, isPending, error, refetch } = useSession();

  return (
    <nav className="border border-gray-300 bg-white shadow-xl">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link
          className="flex items-center gap-2 text-xl font-semibold text-primary"
          href="/"
        >
          <Briefcase />
          Job Tracker
        </Link>

        <div className="ml-auto flex items-center gap-4">
          {session?.user ? (
            <>
              <Link
                className="text-sm font-medium text-muted-foreground hover:text-primary"
                href="/dashboard"
              >
                <Button variant="outline"> dashboard</Button>
              </Link>
              <DropDownMenu />
            </>
          ) : (
            <>
              <Link
                className="text-sm font-medium text-muted-foreground hover:text-primary"
                href="/sign-in"
              >
                <Button variant="ghost"> Sign In</Button>
              </Link>
              <Link href="/sign-up">
                <Button className="text-sm font-medium text-gray-100 bg-primary hover:bg-primary/90">
                  Start for free
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
