import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import type { Route } from "./+types/login";
import { authClient } from "@/lib/auth.client";
import { requireGuest } from "@/lib/route-guards.server";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-field";
import { loginSchema, type LoginFormData } from "@/lib/schemas/auth";

// Redirect authenticated users to home page
export async function loader({ request }: Route.LoaderArgs) {
  await requireGuest(request);
  return null;
}

export function meta() {
  return [
    { title: "Login - SnapFlow" },
    { name: "description", content: "Sign in to your SnapFlow account" },
  ];
}

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setError("");

    try {
      const { data: authData, error: signInError } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      });

      if (signInError) {
        setError(signInError.message || "Invalid email or password.");
        return;
      }

      if (authData) {
        // Successfully signed in, redirect to profile
        navigate("/profile");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-16">
      <div className="border-border bg-card w-full max-w-md rounded-lg border p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive rounded-md border border-red-500/50 p-3 text-sm">
              {error}
            </div>
          )}

          <FormInput
            label="Email"
            id="email"
            type="email"
            error={errors.email?.message}
            disabled={isSubmitting}
            placeholder="john.doe@example.com"
            autoComplete="email"
            {...register("email")}
          />

          <FormInput
            label="Password"
            id="password"
            type="password"
            error={errors.password?.message}
            disabled={isSubmitting}
            placeholder="••••••••"
            autoComplete="current-password"
            {...register("password")}
          />

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-muted-foreground text-sm">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
