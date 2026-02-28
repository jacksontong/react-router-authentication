import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoaderData } from "react-router";
import type { Route } from "./+types/profile";
import { authClient } from "@/lib/auth.client";
import { requireAuth } from "@/lib/route-guards.server";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-field";
import { profileSchema, type ProfileFormData } from "@/lib/schemas/auth";

// Protect this route - redirect unauthenticated users to login
export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireAuth(request);
  return { session };
}

export function meta() {
  return [
    { title: "Profile - SnapFlow" },
    { name: "description", content: "Manage your SnapFlow profile" },
  ];
}

export default function Profile() {
  const { session } = useLoaderData<typeof loader>();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  // Initialize form with user data
  useEffect(() => {
    if (session?.user?.name) {
      const nameParts = session.user.name.split(" ");
      reset({
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
      });
    }
  }, [session, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    setError("");
    setSuccess("");

    try {
      const { data: authData, error: updateError } = await authClient.updateUser({
        name: `${data.firstName} ${data.lastName}`.trim(),
      });

      if (updateError) {
        setError(updateError.message || "Failed to update profile.");
        return;
      }

      if (authData) {
        setSuccess("Profile updated successfully!");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your account information</p>
        </div>

        <div className="border-border bg-card space-y-8 rounded-lg border p-8 shadow-lg">
          {/* User Info Section */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Account Information</h2>
            <div className="space-y-2">
              <div>
                <span className="text-muted-foreground text-sm">Email</span>
                <p className="font-medium">{session.user.email}</p>
              </div>
            </div>
          </div>

          {/* Edit Profile Form */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Edit Profile</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive rounded-md border border-red-500/50 p-3 text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="rounded-md border border-green-500/50 bg-green-500/10 p-3 text-sm text-green-600 dark:text-green-400">
                  {success}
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

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
