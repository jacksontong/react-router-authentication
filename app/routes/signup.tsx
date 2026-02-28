import { useState } from "react";
import { Link, useNavigate, redirect } from "react-router";
import type { Route } from "./+types/signup";
import { authClient } from "@/lib/auth.client";
import { auth } from "@/lib/auth.server";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-field";

// Redirect authenticated users to home page
export async function loader({ request }: Route.LoaderArgs) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (session) {
    throw redirect("/");
  }

  return null;
}

export function meta() {
  return [
    { title: "Sign Up - SnapFlow" },
    { name: "description", content: "Create your SnapFlow account" },
  ];
}

export default function SignUp() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { data, error: signUpError } = await authClient.signUp.email({
        email,
        password,
        name: `${firstName} ${lastName}`.trim(),
      });

      if (signUpError) {
        setError(signUpError.message || "Failed to sign up. Please try again.");
        setIsLoading(false);
        return;
      }

      if (data) {
        // Successfully signed up, redirect to profile
        navigate("/profile");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-16">
      <div className="border-border bg-card w-full max-w-md rounded-lg border p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold">Create Account</h1>
          <p className="text-muted-foreground">Sign up to get started with SnapFlow</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive rounded-md border border-red-500/50 p-3 text-sm">
              {error}
            </div>
          )}

          <FormInput
            label="First Name"
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            disabled={isLoading}
            placeholder="John"
          />

          <FormInput
            label="Last Name"
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            disabled={isLoading}
            placeholder="Doe"
          />

          <FormInput
            label="Email"
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            placeholder="john.doe@example.com"
          />

          <FormInput
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            placeholder="••••••••"
            minLength={8}
          />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-muted-foreground text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
