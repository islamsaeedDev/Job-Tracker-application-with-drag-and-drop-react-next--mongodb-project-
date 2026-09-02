"use client";
import { Button } from "@/app/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { signUp } from "@/app/lib/auth/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignUp() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const result = await signUp.email({
        name,
        email,
        password,
        callbackURL: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard`,
      });

      console.log("Sign up response:", result.error);

      if (result.error) {
        setError(
          result.error.message ??
            "An error occurred during sign up. Please try again.",
        );
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      setError("An error occurred during sign up. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-white p-4">
      {/*  shadcn card component*/}

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign up Create an account</CardTitle>
          <CardDescription>
            Create your account to track your job applications
          </CardDescription>
        </CardHeader>

        <form className="flex flex-col gap-1 " onSubmit={handleSubmit}>
          <CardContent>
            {error && (
              <>
                <div className="mb-4 rounded-md bg-red-100 p-1 px-2 text-sm text-red-700">
                  {error}
                </div>
              </>
            )}

            <div className="mb-4">
              <Label className="mb-1" htmlFor="name">
                Name
              </Label>
              <Input
                className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                id="name"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <Label className="mb-1" htmlFor="email">
                Email
              </Label>
              <Input
                className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <Label className="mb-1" htmlFor="password">
                Password
              </Label>
              <Input
                className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                id="password"
                type="password"
                placeholder="Password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full" disabled={loading}>
              Sign Up {loading ? "Creating an account ..." : "Sign Up"}
            </Button>
            <p className="text-sm text-muted-foreground">
              Already have an account?
              <a href="/sign-in" className="text-primary">
                Log in
              </a>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
