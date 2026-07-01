import type { Access, FieldAccess } from "payload";

type Role = "member" | "pro" | "admin";

export const anyone: Access = () => true;

export const authenticated: Access = ({ req: { user } }) => Boolean(user);

export const isAdmin: Access = ({ req: { user } }) =>
  (user?.role as Role) === "admin";

export const isAdminFieldLevel: FieldAccess = ({ req: { user } }) =>
  (user?.role as Role) === "admin";

// Admins can do anything; a user can act on their own document.
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  if ((user.role as Role) === "admin") return true;
  return { id: { equals: user.id } };
};
