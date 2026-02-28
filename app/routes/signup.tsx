import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import type { Route } from "./+types/signup";
import { authClient } from "@/lib/auth.client";
import { requireGuest } from "@/lib/route-guards.server";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-field";
import { signupSchema, type SignupFormData } from "@/lib/schemas/auth";

// Redirect authenticated users to home page
export async function loader({ request }: Route.LoaderArgs) {
  await requireGuest(request);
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
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    setError("");

    try {
      const { data: authData, error: signUpError } = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`.trim(),
      });

      if (signUpError) {
        setError(signUpError.message || "Failed to sign up. Please try again.");
        return;
      }

      if (authData) {
        // Successfully signed up, redirect to profile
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
          <h1 className="mb-2 text-3xl font-bold">Create Account</h1>
          <p className="text-muted-foreground">Sign up to get started with SnapFlow</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive rounded-md border border-red-500/50 p-3 text-sm">
              {error}
            </div>
          )}

          <FormInput
            label="First Name"
            id="firstName"
            type="text"
            error={errors.firstName?.message}
            disabled={isSubmitting}
            placeholder="John"
            {...register("firstName")}
          />

          <FormInput
            label="Last Name"
            id="lastName"
            type="text"
            error={errors.lastName?.message}
            disabled={isSubmitting}
            placeholder="Doe"
            {...register("lastName")}
          />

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
            autoComplete="new-password"
            {...register("password")}
          />

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Sign Up"}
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
