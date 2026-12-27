import type { User } from "@supabase/supabase-js";

export type RootforgeRole = "student" | "instructor" | "admin";

export function roleFromProfile(profile: { role?: string | null } | null): RootforgeRole {
  if (profile?.role === "admin") return "admin";
  if (profile?.role === "instructor") return "instructor";
  return "student";
}

export function canManageContent(role: RootforgeRole): boolean {
  return role === "admin" || role === "instructor";
}

export function isOwnedByUser(user: User | null, ownerId: string | null): boolean {
  return Boolean(user && ownerId && user.id === ownerId);
}
