import type { Access, CollectionBeforeChangeHook, FieldAccess } from "payload";

type SessionUser = { id: string; role?: string | null; profile?: unknown } | null | undefined;

const isAdminUser = (user: SessionUser) => user?.role === "admin";

/** The signed-in user's profile id, whether `profile` is populated or not. */
export function profileIdOf(user: SessionUser): string | null {
  const ref = user?.profile as string | { id: string } | null | undefined;
  if (!ref) return null;
  return typeof ref === "string" ? ref : ref.id;
}

export const anyone: Access = () => true;

export const authenticated: Access = ({ req: { user } }) => Boolean(user);

export const isAdmin: Access = ({ req: { user } }) => isAdminUser(user);

export const isAdminFieldLevel: FieldAccess = ({ req: { user } }) => isAdminUser(user);

// Admins can do anything; a user can act on their own document.
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  if (isAdminUser(user)) return true;
  return { id: { equals: user.id } };
};

/** Admins, or the user referenced by `field` (a relationship to users). */
export const adminOrUserIn =
  (field: string): Access =>
  ({ req: { user } }) => {
    if (!user) return false;
    if (isAdminUser(user)) return true;
    return { [field]: { equals: user.id } };
  };

/** Admins, or the owner of the profile referenced by `field`. */
export const adminOrProfileIn =
  (field: string): Access =>
  ({ req: { user } }) => {
    if (!user) return false;
    if (isAdminUser(user)) return true;
    const profileId = profileIdOf(user);
    return profileId ? { [field]: { equals: profileId } } : false;
  };

/**
 * Forces `field` to the signed-in user on create, so a member can never act
 * as someone else through the REST API. Admins and server code without a user
 * (the Local API) may set it explicitly.
 */
export const setUserOnCreate =
  (field: string): CollectionBeforeChangeHook =>
  ({ data, req: { user }, operation }) => {
    if (operation !== "create" || !user || isAdminUser(user)) return data;
    return { ...data, [field]: user.id };
  };

/** Same as setUserOnCreate, for a relationship to the user's own profile. */
export const setProfileOnCreate =
  (field: string): CollectionBeforeChangeHook =>
  ({ data, req: { user }, operation }) => {
    if (operation !== "create" || !user || isAdminUser(user)) return data;
    return { ...data, [field]: profileIdOf(user) };
  };
