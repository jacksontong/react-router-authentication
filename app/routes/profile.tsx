import { useState, useEffect } from "react";
import { redirect } from "react-router";
import type { Route } from "./+types/profile";
import { authClient } from "@/lib/auth.client";
import { auth } from "@/lib/auth.server";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-field";

// Protect this route - redirect unauthenticated users to login
export async function loader({ request }: Route.LoaderArgs) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    throw redirect("/login");
  }

  return null;
}

export function meta() {
  return [
    { title: "Profile - SnapFlow" },
    { name: "description", content: "Manage your SnapFlow profile" },
  ];
}

export default function Profile() {
  const { data: session, isPending } = authClient.useSession();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Initialize form with user data
  useEffect(() => {
    if (session?.user?.name) {
      const nameParts = session.user.name.split(" ");
      setFirstName(nameParts[0] || "");
      setLastName(nameParts.slice(1).join(" ") || "");
    }
  }, [session]);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const { data, error: updateError } = await authClient.updateUser({
        name: `${firstName} ${lastName}`.trim(),
      });

      if (updateError) {
        setError(updateError.message || "Failed to update profile.");
        setIsLoading(false);
        return;
      }

      if (data) {
        setSuccess("Profile updated successfully!");
        setIsLoading(false);
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  // Show loading state while checking authentication
  if (isPending) {
    return (
      <div className="container mx-auto flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-16">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Don't render if no session (will redirect)
  if (!session) {
    return null;
  }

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
            <form onSubmit={handleSubmit} className="space-y-4">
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

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
